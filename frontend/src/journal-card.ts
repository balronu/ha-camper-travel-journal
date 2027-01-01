import { css, html } from "lit";
import { live } from "lit/directives/live.js";
import { TravelCard, defineOnce } from "./base-card";
import { assignInterruption, createStopFromInterruption, createTankEvent, deleteDrive, deleteTankEvent, list, listFuelExpenses, listTankbook, listVehicles, subscribeDrives, unlinkTankEvent, updateTankEvent, type ConsumptionInterval, type Drive, type Expense, type Snapshot, type TankbookSnapshot, type TankEvent, type Trip, type TripInterruption, type Vehicle } from "./api";
import { clearActiveTrip, publishActiveTrip, readActiveTrip, type TripContextDetail, ACTIVE_TRIP_CHANGED_EVENT } from "./trip-context";
import { notifyTravelChanged, TRAVEL_DATA_CHANGED_EVENT } from "./expense-events";
import { placeCategoryLabel, driveDeleteMessages, formatDateTime, formatDecimal, formatDuration, formatMoneyMinor, formatTripPeriod, messages, parseLocalizedDecimal, statusLabel, tankbookDiagnostic, tankbookFormMessages } from "./i18n";
import { orderedJournalModules, type JournalModuleId } from "./journal-modules";
import { driveMessages } from "./drive-management-i18n";
import "./drive-management";

type JournalConfig = { vehicle_id: string; modules?: string[]; module_order?: string[] };

type TankbookForm = {
  occurred_at: string; fuel_type: string; liters: string; price_per_liter: string;
  amount_minor: string; odometer_km: string; fill_level: string; station: string; note: string;
};

function localTankTime(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

function newTankbookForm(): TankbookForm {
  return { occurred_at: localTankTime(new Date()), fuel_type: "diesel", liters: "", price_per_liter: "", amount_minor: "", odometer_km: "", fill_level: "unknown", station: "", note: "" };
}

const overnightKinds = new Set(["campsite", "rv_site", "wild_camp", "overnight"]);

/** Own the journal navigation and the context of the currently opened trip. */
export class JournalCard extends TravelCard {
  private overview?: Snapshot;
  private detail?: Snapshot;
  private openTripId = "";
  private selectedTripId = "";
  private loading = false;
  private error = "";
  private readonly onActiveTripChanged = (event: Event) => {
    const detail = (event as CustomEvent<TripContextDetail>).detail;
    if (detail?.vehicleId !== this.vehicleId || !detail.tripId || detail.tripId === this.openTripId) return;
    if (this.openTripId) void this.openTrip(detail.tripId);
  };
  private readonly onTravelDataChanged = (event: Event) => {
    const detail = (event as CustomEvent<{ vehicleId: string; tripId: string }>).detail;
    if (detail?.vehicleId !== this.vehicleId) return;
    this.driveRevision++;
    void this.refreshOverview();
  };
  private driveRevision = 0;
  private driveSubscription = 0;
  private unsubscribeDrives?: () => void;
  private historyOpen = false;
  private vehicles: Vehicle[] = [];
  private interruptionDialog?: TripInterruption;
  private interruptionAction: "fuel_stop" | "destination" | "break_stop" | "stop" | "overnight" | "pause" | "ignored" = "stop";
  private interruptionPlaceId = "";
  private interruptionName = "";

  private interruptionAddress = "";
  private interruptionDescription = "";
  private interruptionWebsite = "";
  private interruptionSaving = false;
  private deletingDrive?: Drive;
  private driveDeleting = false;
  private overviewRequest = 0;
  private detailRequest = 0;
  private tankbook?: TankbookSnapshot;
  private fuelExpenses: Expense[] = [];
  private fuelImportDialogOpen = false;
  private tankbookExpenseId = "";
  private tankbookEditing?: TankEvent;
  private tankbookSaving = false;
  private tankbookForm = newTankbookForm();
  private tankbookIssue?: { message: string; field?: keyof TankbookForm; confirmAmount?: boolean };
  private tankbookStatus: "" | "saved" | "refreshing" | "refresh-failed" = "";
  private tankbookRequest = 0;
  private tankbookContext = 0;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener(ACTIVE_TRIP_CHANGED_EVENT, this.onActiveTripChanged);
    window.addEventListener(TRAVEL_DATA_CHANGED_EVENT, this.onTravelDataChanged);
    this.watchDrives();
    void this.refreshOverview();
  }
  disconnectedCallback() {
    window.removeEventListener(ACTIVE_TRIP_CHANGED_EVENT, this.onActiveTripChanged);
    window.removeEventListener(TRAVEL_DATA_CHANGED_EVENT, this.onTravelDataChanged);
    this.driveSubscription++;
    this.unsubscribeDrives?.();
    this.unsubscribeDrives = undefined;
    super.disconnectedCallback();
  }
  protected onHassConnectionChanged() { this.watchDrives(); void this.refreshOverview(); }
  protected onConfigChanged() {
    this.closeTrip(false);
    this.historyOpen = false;
    this.tankbook = undefined;
    this.tankbookContext++;
    this.tankbookSaving = false;
    this.fuelImportDialogOpen = false;
    this.resetTankEventForm();
    this.watchDrives();
    void this.refreshOverview();
  }
  private watchDrives() {
    const subscription = ++this.driveSubscription;
    this.unsubscribeDrives?.();
    this.unsubscribeDrives = undefined;
    if (!this.isConnected || !this.hass || !this.vehicleId) return;
    void subscribeDrives(this.hass, this.vehicleId, () => void this.refreshOverview())?.then((unsubscribe) => {
      if (subscription === this.driveSubscription && this.isConnected) this.unsubscribeDrives = unsubscribe;
      else unsubscribe();
    }).catch(() => {});
  }
  protected updated() {
    const dialog = this.renderRoot.querySelector("dialog.interruption-dialog") as HTMLDialogElement | null;
    if (dialog) {
      if (this.interruptionDialog && !dialog.open) dialog.showModal();
      if (!this.interruptionDialog && dialog.open) dialog.close();
    }
    const driveDialog = this.renderRoot.querySelector("dialog.drive-delete-dialog") as HTMLDialogElement | null;
    if (driveDialog) {
      if (this.deletingDrive && !driveDialog.open) driveDialog.showModal();
      if (!this.deletingDrive && driveDialog.open) driveDialog.close();
    }
    const fuelDialog = this.renderRoot.querySelector("dialog.fuel-import-dialog") as HTMLDialogElement | null;
    if (fuelDialog) {
      if (this.fuelImportDialogOpen && !fuelDialog.open) fuelDialog.showModal();
      if (!this.fuelImportDialogOpen && fuelDialog.open) fuelDialog.close();
    }
  }

  private async refreshOverview(): Promise<boolean> {
    if (!this.hass || !this.vehicleId) return false;
    const request = ++this.overviewRequest;
    this.loading = true; this.error = ""; this.requestUpdate();
    try {
      const overview = await list(this.hass, this.vehicleId, undefined, false);
      if (request !== this.overviewRequest) return false;
      this.overview = overview;
      if (this.openTripId && !overview.trips.some((trip) => trip.id === this.openTripId)) {
        this.openTripId = "";
        this.detail = undefined;
        clearActiveTrip(this.vehicleId, "journal");
      }
      const vehicles = await listVehicles(this.hass).catch(() => []);
      if (request !== this.overviewRequest) return false;
      this.vehicles = vehicles;
      this.vehicleName = vehicles.find((vehicle) => vehicle.vehicle_id === this.vehicleId)?.name ?? "";
      const remembered = this.overview.trips.find(t => t.status === "active")?.id || readActiveTrip(this.vehicleId);
      this.selectedTripId = this.overview.trips.some((trip) => trip.id === (this.openTripId || remembered)) ? (this.openTripId || remembered) : "";
      if (this.openTripId && this.overview.trips.some((trip) => trip.id === this.openTripId)) await this.loadDetail(this.openTripId);
      return true;
    } catch { if (request === this.overviewRequest) this.error = messages(this.hass).loadError; return false; }
    finally { if (request === this.overviewRequest) { this.loading = false; this.requestUpdate(); } }
  }
  private async loadDetail(tripId: string) {
    if (!this.hass || !tripId) return;
    const request = ++this.detailRequest;
    const detail = await list(this.hass, this.vehicleId, tripId, false);
    if (request !== this.detailRequest || this.openTripId !== tripId) return;
    if (this.tankbookEnabled()) await this.loadTankbook();
    if (request === this.detailRequest && this.openTripId === tripId) this.detail = detail;
  }
  private tankbookEnabled() { return orderedJournalModules(this.config.modules, this.config.module_order).includes("tankbook"); }
  private async loadTankbook() {
    if (!this.hass) return;
    const context = this.tankbookContext;
    const request = ++this.tankbookRequest;
    const snapshot = await listTankbook(this.hass, this.vehicleId);
    if (context === this.tankbookContext && request === this.tankbookRequest) this.tankbook = snapshot;
  }
  private editTankEvent(event: TankEvent) {
    if (this.tankbookSaving) return;
    this.tankbookEditing = event;
    this.tankbookExpenseId = event.expense_id ?? "";
    this.tankbookForm = {
      occurred_at: localTankTime(new Date(event.occurred_at)), fuel_type: event.fuel_type, liters: String(event.liters),
      price_per_liter: event.price_per_liter == null ? "" : String(event.price_per_liter),
      amount_minor: event.amount_minor == null ? "" : String(event.amount_minor / 100),
      odometer_km: event.odometer_km == null ? "" : String(event.odometer_km),
      fill_level: event.fill_level, station: event.station ?? "", note: event.note ?? "",
    };
    this.tankbookIssue = undefined;
    this.requestUpdate();
  }
  private resetTankEventForm() {
    this.tankbookEditing = undefined;
    this.tankbookExpenseId = "";
    this.tankbookForm = newTankbookForm();
    this.tankbookIssue = undefined;
    this.tankbookStatus = "";
  }
  private changeTankField(field: keyof TankbookForm, event: Event) {
    const input = event.currentTarget as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    this.tankbookForm[field] = input.value;
    if (this.tankbookIssue) {
      this.tankbookIssue = undefined;
      this.requestUpdate();
    }
  }
  private tankbookError(message: string, field?: keyof TankbookForm, confirmAmount = false) {
    this.tankbookIssue = { message, field, confirmAmount };
    this.requestUpdate();
  }
  private async refreshSavedTankbook() {
    if (this.tankbookStatus === "refreshing") return;
    const context = this.tankbookContext;
    this.tankbookStatus = "refreshing";
    this.requestUpdate();
    try {
      await this.loadTankbook();
      if (context === this.tankbookContext) this.tankbookStatus = "saved";
    } catch {
      if (context === this.tankbookContext) this.tankbookStatus = "refresh-failed";
    } finally { this.requestUpdate(); }
  }
  private async saveTankEvent(confirmAmountDifference = false) {
    if (this.tankbookSaving || this.tankbookStatus === "refreshing") return;
    if (confirmAmountDifference && !this.tankbookIssue?.confirmAmount) return;
    const hass = this.hass;
    const text = tankbookFormMessages(hass);
    if (!hass) return this.tankbookError(text.errors.disconnected);

    const form = this.tankbookForm;
    const date = new Date(form.occurred_at);
    if (!Number.isFinite(date.getTime()) || localTankTime(date) !== form.occurred_at) {
      return this.tankbookError(text.dateError, "occurred_at");
    }
    const liters = parseLocalizedDecimal(form.liters);
    const price = parseLocalizedDecimal(form.price_per_liter);
    const amount = parseLocalizedDecimal(form.amount_minor);
    const amountMinor = amount === null ? null : Math.round(amount * 100);
    const odometer = parseLocalizedDecimal(form.odometer_km);
    if (liters === null || liters <= 0) return this.tankbookError(text.litersError, "liters");
    if (form.price_per_liter.trim() && price === null) return this.tankbookError(text.priceError, "price_per_liter");
    if (form.amount_minor.trim() &&
        (amountMinor === null || !Number.isSafeInteger(amountMinor) || amountMinor / 100 !== amount)) {
      return this.tankbookError(text.amountError, "amount_minor");
    }
    if (form.odometer_km.trim() && odometer === null) return this.tankbookError(text.odometerError, "odometer_km");

    const original = this.tankbookEditing;
    const occurredAt = original && localTankTime(new Date(original.occurred_at)) === form.occurred_at
      ? original.occurred_at : date.toISOString();
    const data = {
      occurred_at: occurredAt, fuel_type: form.fuel_type, liters, fill_level: form.fill_level,
      price_per_liter: price, amount_minor: amountMinor, odometer_km: odometer,
      station: form.station.trim() || null, note: form.note.trim() || null,
      expense_id: this.tankbookExpenseId || null,
      ...(confirmAmountDifference ? { confirm_amount_difference: true } : {}),
    };
    const context = this.tankbookContext;
    this.tankbookIssue = undefined;
    this.tankbookStatus = "";
    this.tankbookSaving = true;
    this.requestUpdate();
    try {
      if (original) await updateTankEvent(hass, this.vehicleId, original.id, data);
      else await createTankEvent(hass, this.vehicleId, data);
    } catch (error) {
      if (context !== this.tankbookContext) return;
      const failure = error as { code?: string | number; message?: string } | null;
      const code = String(failure?.code ?? failure?.message ?? "");
      if (code === "tankbook_values_inconsistent" && price !== null && amountMinor !== null) {
        const expected = new Intl.NumberFormat(hass.locale?.language, { style: "currency", currency: "EUR" }).format(liters * price);
        this.tankbookError(text.difference(expected, formatMoneyMinor(amountMinor, "EUR", hass)), "amount_minor", true);
      } else {
        const validation = {
          timestamp_invalid: [text.dateError, "occurred_at"],
          timestamp_must_be_utc: [text.dateError, "occurred_at"],
          tankbook_timestamp_invalid: [text.dateError, "occurred_at"],
          tankbook_liters_invalid: [text.litersError, "liters"],
          tankbook_liters_required: [text.litersError, "liters"],
          tankbook_price_per_liter_invalid: [text.priceError, "price_per_liter"],
          tankbook_amount_minor_invalid: [text.amountError, "amount_minor"],
          tankbook_odometer_invalid: [text.odometerError, "odometer_km"],
          tankbook_fuel_type_invalid: [text.errors.tankbook_fuel_type_invalid, "fuel_type"],
          tankbook_fill_level_invalid: [text.errors.tankbook_fill_level_invalid, "fill_level"],
        } satisfies Record<string, [string, keyof TankbookForm]>;
        const fieldError = validation[code as keyof typeof validation];
        if (fieldError) this.tankbookError(fieldError[0], fieldError[1]);
        else if (code === "1" || code === "3" || code === "connection_lost") this.tankbookError(text.errors.disconnected);
        else this.tankbookError(Object.hasOwn(text.errors, code) ? text.errors[code as keyof typeof text.errors] : text.saveError);
      }
      return;
    } finally {
      if (context === this.tankbookContext) {
        this.tankbookSaving = false;
        this.requestUpdate();
      }
    }
    if (context !== this.tankbookContext) return;
    this.resetTankEventForm();
    await this.refreshSavedTankbook();
  }
  private async openFuelImportDialog() {
    if (!this.hass || this.fuelImportDialogOpen || this.tankbookSaving) return;
    this.fuelImportDialogOpen = true; this.fuelExpenses = []; this.requestUpdate();
    try { this.fuelExpenses = await listFuelExpenses(this.hass, this.vehicleId); }
    catch (error) { this.error = error instanceof Error ? error.message : messages(this.hass).loadError; this.fuelImportDialogOpen = false; }
    finally { this.requestUpdate(); }
  }
  private closeFuelImportDialog() { this.fuelImportDialogOpen = false; this.requestUpdate(); }
  private importFuelExpense(expense: Expense) {
    const date = expense.occurred_on || expense.occurred_at.slice(0, 10);
    const time = expense.occurred_time || expense.occurred_at.slice(11, 16);
    this.tankbookExpenseId = expense.id;
    this.tankbookIssue = undefined;
    this.tankbookForm = { occurred_at: `${date}T${time}`, fuel_type: "other", liters: expense.fuel_liters == null ? "" : String(expense.fuel_liters), price_per_liter: expense.fuel_price_per_liter == null ? "" : String(expense.fuel_price_per_liter), amount_minor: String(expense.amount_minor / 100), odometer_km: expense.odometer_km == null ? "" : String(expense.odometer_km), fill_level: "unknown", station: "", note: expense.note ?? "" };
    this.closeFuelImportDialog();
  }
  private async unlinkTankEventLink(event: TankEvent) {
    if (!this.hass || this.tankbookSaving || !event.expense_id || !window.confirm("Verknüpfung zwischen Kosten und Tankbuch wirklich lösen?")) return;
    try { await unlinkTankEvent(this.hass, this.vehicleId, event.id); await this.loadTankbook(); this.tankbookExpenseId = ""; this.requestUpdate(); }
    catch (error) { this.error = error instanceof Error ? error.message : messages(this.hass).loadError; this.requestUpdate(); }
  }
  private async removeTankEvent(event: TankEvent) {
    if (!this.hass || this.tankbookSaving || !window.confirm(`Tankvorgang vom ${formatDateTime(event.occurred_at, this.hass)} löschen?`)) return;
    try { await deleteTankEvent(this.hass, this.vehicleId, event.id); await this.loadTankbook(); if (this.tankbookEditing?.id === event.id) this.resetTankEventForm(); this.requestUpdate(); } catch (error) { this.error = error instanceof Error ? error.message : messages(this.hass).loadError; this.requestUpdate(); }
  }
  private async openTrip(tripId = this.selectedTripId) {
    if (!tripId || !this.overview?.trips.some((trip) => trip.id === tripId)) return;
    this.loading = true; this.error = ""; this.openTripId = tripId; this.selectedTripId = tripId;
    try { await this.loadDetail(tripId); publishActiveTrip({ vehicleId: this.vehicleId, tripId, source: "journal" }); }
    catch { this.error = messages(this.hass).loadError; this.openTripId = ""; }
    finally { this.loading = false; this.requestUpdate(); }
  }
  private closeTrip(confirm = true) {
    this.openTripId = ""; this.detail = undefined; clearActiveTrip(this.vehicleId, "journal"); this.requestUpdate();
  }
  private openDriveDeleteDialog(drive: Drive) { if (this.driveDeleting) return; this.deletingDrive = drive; this.requestUpdate(); }
  private closeDriveDeleteDialog() { if (this.driveDeleting) return; this.deletingDrive = undefined; this.requestUpdate(); }
  private async confirmDriveDelete() {
    if (!this.hass || !this.deletingDrive || this.driveDeleting || !this.openTripId) return;
    const drive = this.deletingDrive;
    this.driveDeleting = true; this.requestUpdate();
    try {
      await deleteDrive(this.hass, this.vehicleId, drive.id);
      this.deletingDrive = undefined;
      const refreshed = await this.refreshOverview();
      if (!refreshed) throw new Error("refresh_failed");
      notifyTravelChanged({ vehicleId: this.vehicleId, tripId: this.openTripId });
    } catch { this.error = messages(this.hass).driveDeleteError ?? messages(this.hass).loadError; }
    finally { this.driveDeleting = false; this.requestUpdate(); }
  }
  private trip() { return this.overview?.trips.find((trip) => trip.id === this.openTripId) ?? this.detail?.trips.find((trip) => trip.id === this.openTripId); }
  private async onTripCreated(event: Event) {
    const tripId = (event as CustomEvent<{ tripId?: string }>).detail?.tripId;
    await this.refreshOverview();
    if (tripId) await this.openTrip(tripId);
  }
  private async onDriveTripCreated(event: Event) {
    const { tripId, vehicleId } = (event as CustomEvent<{ tripId: string; vehicleId: string }>).detail;
    if (vehicleId !== this.vehicleId || !await this.refreshOverview()) return;
    this.historyOpen = false;
    await this.openTrip(tripId);
  }
  private openTripCreateDialog() {
    const editor = this.renderRoot.querySelector<HTMLElement & { openTripCreate?: () => void }>("camper-travel-journal-manager-card");
    editor?.openTripCreate?.();
  }
  private openInterruptionDialog(item: TripInterruption) {
    this.interruptionDialog = item;
    this.interruptionAction = item.status === "unassigned" ? "break_stop" : item.status === "overnight" ? "overnight" : item.status === "stop" ? "stop" : item.status;
    this.interruptionPlaceId = item.existing_place_id ?? "";
    this.interruptionName = "";

    this.interruptionAddress = "";
    this.interruptionDescription = "";
    this.interruptionWebsite = "";
    this.requestUpdate();
  }
  private closeInterruptionDialog() { this.interruptionDialog = undefined; this.interruptionSaving = false; this.requestUpdate(); }
  private async saveInterruption() {
    if (!this.hass || !this.openTripId || !this.interruptionDialog) return;
    const item = this.interruptionDialog;
    this.interruptionSaving = true; this.requestUpdate();
    try {
      if (this.interruptionAction !== "ignored" && this.interruptionAction !== "pause") {
        if (this.interruptionPlaceId) {
          await assignInterruption(this.hass, this.vehicleId, this.openTripId, item.id, this.interruptionAction === "overnight" ? "overnight" : "stop", this.interruptionPlaceId);
        } else {

          await createStopFromInterruption(this.hass, this.vehicleId, this.openTripId, item.id, { name: this.interruptionName.trim() || placeCategoryLabel(this.interruptionAction, this.hass), place_type: this.interruptionAction, overnight: this.interruptionAction === "overnight", address: this.interruptionAddress.trim(), description: this.interruptionDescription.trim(), website_url: this.interruptionWebsite.trim() || undefined });
        }
      } else {
        await assignInterruption(this.hass, this.vehicleId, this.openTripId, item.id, this.interruptionAction);
      }
      const refreshed = await this.refreshOverview();
      if (!refreshed) {
        this.error = "Aufenthalt gespeichert, aber die Reiseübersicht konnte nicht aktualisiert werden. Bitte später erneut laden.";
        this.interruptionSaving = false; this.requestUpdate();
        return;
      }
      this.closeInterruptionDialog();
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      const details: Record<string, string> = {
        invalid_input: "Die Eingaben sind ungültig.",
        timestamp_invalid: "Bitte Datum und Uhrzeit prüfen.",
        permission_denied: "Die Berechtigung zum Speichern fehlt.",
        conflict: "Der Datensatz wurde zwischenzeitlich geändert. Bitte neu laden.",
        database_error: "Der Server konnte die Änderung nicht speichern.",
        request_failed: "Der Server konnte die Änderung nicht verarbeiten.",
        interruption_not_found: "Die Unterbrechung existiert nicht mehr.",
        interruption_place_required: "Bitte einen Ort auswählen.",
        trip_not_found: "Die Reise existiert nicht mehr.",
        vehicle_mismatch: "Reise und Fahrzeug passen nicht zusammen.",
        website_url_invalid: "Die Webseite muss mit http:// oder https:// beginnen.",
      };
      this.error = code === "place_name_required" ? "Bitte einen Namen eingeben." : `Aufenthalt konnte nicht gespeichert werden${details[code] ? `: ${details[code]}` : ". Bitte Eingaben prüfen und erneut versuchen."}`;
      this.interruptionSaving = false; this.requestUpdate();
    }
  }
  private section(title: string, icon: string, count: number | undefined, content: unknown, open = false) {
    return html`<section class="journal-section"><details ?open=${open} @toggle=${(event: Event) => this.onSectionToggle(event)}><summary><span class="section-title"><span aria-hidden="true">${icon}</span><strong>${title}</strong></span>${count === undefined ? "" : html`<span class="count">${count}</span>`}</summary><div class="section-content">${content}</div></details></section>`;
  }
  private onSectionToggle(event: Event) {
    const current = event.currentTarget as HTMLDetailsElement;
    if (!current.open) return;
    this.shadowRoot?.querySelectorAll<HTMLDetailsElement>(".journal-section details").forEach((details) => { if (details !== current) details.open = false; });
  }
  private renderTankbookForm(lang: ReturnType<typeof messages>) {
    const text = tankbookFormMessages(this.hass);
    const issue = this.tankbookIssue;
    const busy = this.tankbookSaving || this.tankbookStatus === "refreshing";
    const invalid = (field: keyof TankbookForm) => issue?.field === field;
    const input = (field: keyof TankbookForm, label: string, type = "text", decimal = false, required = false) => html`
      <label>${label}
        <input name=${field} type=${type} inputmode=${decimal ? "decimal" : "text"} ?required=${required}
          .value=${live(this.tankbookForm[field])} aria-invalid=${invalid(field)}
          aria-describedby=${invalid(field) ? "tankbook-issue" : ""}
          @input=${(event: Event) => this.changeTankField(field, event)}>
      </label>`;
    return html`
      <form class="tankbook-form" novalidate @submit=${(event: SubmitEvent) => { event.preventDefault(); void this.saveTankEvent(); }}>
        <fieldset class="form-grid" ?disabled=${busy}>
          <div class="actions full-width">
            <button type="button" class="secondary" @click=${() => void this.openFuelImportDialog()}>${text.importCost}</button>
            ${this.tankbookExpenseId ? html`<span class="muted">${text.imported}</span>` : ""}
          </div>
          ${input("occurred_at", text.dateTime, "datetime-local", false, true)}
          <label>${text.fuel}
            <select name="fuel_type" .value=${live(this.tankbookForm.fuel_type)} aria-invalid=${invalid("fuel_type")}
              aria-describedby=${invalid("fuel_type") ? "tankbook-issue" : ""}
              @change=${(event: Event) => this.changeTankField("fuel_type", event)}>
              <option value="diesel">Diesel</option><option value="adblue">AdBlue</option><option value="other">${text.other}</option>
            </select>
          </label>
          ${input("liters", text.liters, "text", true, true)}
          <label>${text.fill}
            <select name="fill_level" .value=${live(this.tankbookForm.fill_level)} aria-invalid=${invalid("fill_level")}
              aria-describedby=${invalid("fill_level") ? "tankbook-issue" : ""}
              @change=${(event: Event) => this.changeTankField("fill_level", event)}>
              <option value="full">${text.full}</option><option value="partial">${text.partial}</option><option value="unknown">${text.unknown}</option>
            </select>
          </label>
          ${input("odometer_km", text.odometer, "text", true)}
          ${input("price_per_liter", text.price, "text", true)}
          ${input("amount_minor", text.amount, "text", true)}
          ${input("station", text.station)}
          <label class="full-width">${text.note}
            <textarea name="note" .value=${live(this.tankbookForm.note)} @input=${(event: Event) => this.changeTankField("note", event)}></textarea>
          </label>
          ${issue ? html`<p id="tankbook-issue" class="error full-width" role="alert">${issue.message}</p>` : ""}
          <div class="actions full-width">
            <button type="submit">${this.tankbookEditing ? text.edit : text.add}</button>
            ${issue?.confirmAmount ? html`<button type="button" data-action="confirm-amount" @click=${() => void this.saveTankEvent(true)}>${text.confirmAmount}</button>` : ""}
            ${this.tankbookEditing ? html`<button type="button" class="secondary" @click=${() => { this.resetTankEventForm(); this.requestUpdate(); }}>${lang.cancel}</button>` : ""}
          </div>
        </fieldset>
        <div class="tankbook-status" role="status">
          ${this.tankbookSaving ? lang.saving : ""}
          ${this.tankbookStatus === "saved" ? text.saved : ""}
          ${this.tankbookStatus === "refreshing" ? `${text.saved} ${text.refreshing}` : ""}
          ${this.tankbookStatus === "refresh-failed" ? text.refreshError : ""}
        </div>
        ${this.tankbookStatus === "refresh-failed" ? html`
          <button type="button" class="secondary" data-action="refresh-tankbook" @click=${() => void this.refreshSavedTankbook()}>${text.refresh}</button>` : ""}
      </form>`;
  }
  private renderTankbook(lang: ReturnType<typeof messages>) {
    const events = this.tankbook?.events ?? [];
    const intervals = this.tankbook?.consumption?.intervals?.diesel ?? [];
    const english = (this.hass?.locale?.language ?? "").toLowerCase().startsWith("en");
    const qualityLabel = (quality: string) => quality === "measured" ? "gemessen" : quality === "estimated" ? "geschätzt" : quality === "incomplete" ? "unvollständig" : "nicht berechenbar";
    const sourceLabel = (source: string) => english ? (source === "odometer" ? "Distance from odometer" : source === "gps_drives" ? "Distance from GPS drives" : source === "gps_drives_incomplete" ? "GPS drives · incomplete coverage" : "No GPS driving distance") : source === "odometer" ? "Strecke aus Kilometerständen" : source === "gps_drives" ? "Strecke aus GPS-Fahrten" : source === "gps_drives_incomplete" ? "GPS-Fahrten · Abdeckung unvollständig" : "Keine GPS-Fahrstrecke";
    const qualityText = (quality: string) => english ? (quality === "measured" ? "measured" : quality === "estimated" ? "estimated" : quality === "incomplete" ? "incomplete" : "not calculable") : qualityLabel(quality);
    return html`<div class="tankbook">${this.renderTankbookForm(lang)}<p class="muted">Tankausgaben werden nicht automatisch als neue Kosten gebucht. Heizungsverbrauch: unbekannt, solange keine belastbaren Webasto-Daten hinterlegt sind.</p>${intervals.map((interval: ConsumptionInterval) => { const diagnostic = tankbookDiagnostic(interval.note, this.hass, interval.combined_l_per_100km != null); return html`<article class="tankbook-interval"><strong>${interval.combined_l_per_100km == null ? (english ? "Consumption not reliably calculable" : "Verbrauch nicht zuverlässig berechenbar") : `${english ? "Estimated combined consumption" : "Geschätzter kombinierter Verbrauch"}: ${formatDecimal(interval.combined_l_per_100km, 2, this.hass)} l/100 km`}</strong><span>${sourceLabel(interval.distance_source)} · ${qualityText(interval.quality)}</span><span>${english ? "Measured diesel quantity" : "Gemessene Dieselmenge"}: ${formatDecimal(interval.liters, 3, this.hass)} l · ${interval.distance_km == null ? (english ? "No sufficient GPS distance" : "Keine ausreichende GPS-Strecke") : `${english ? "Distance" : "Strecke"}: ${formatDecimal(interval.distance_km, 1, this.hass)} km`} · ${interval.heater_quality === "unknown" ? (english ? "Heating consumption unknown" : "Heizungsverbrauch unbekannt") : (english ? "Heating consumption estimated" : "Heizungsverbrauch geschätzt")}</span>${diagnostic ? html`<span class="muted">${diagnostic.prefix}: ${diagnostic.text}</span>` : ""}</article>`; })}<div class="tankbook-events">${events.map((event) => html`<article class="tankbook-event"><div><strong>${event.fuel_type === "diesel" ? "Diesel" : event.fuel_type === "adblue" ? "AdBlue" : "Sonstiges"} · ${formatDecimal(event.liters, 3, this.hass)} l</strong><span>${formatDateTime(event.occurred_at, this.hass)} · ${event.fill_level === "full" ? "Volltankung" : event.fill_level === "partial" ? "Teilbetankung" : "Füllstand unbekannt"}</span><span>${event.odometer_km == null ? "Kilometerstand fehlt" : `${formatDecimal(event.odometer_km, 1, this.hass)} km`}${event.amount_minor == null ? " · Belegbetrag fehlt" : ` · ${formatMoneyMinor(event.amount_minor, "EUR", this.hass)}`}</span>${event.expense_id ? html`<span>Aus Kosten übernommen</span>` : ""}</div><span class="actions"><button type="button" class="secondary" data-action="edit" @click=${() => this.editTankEvent(event)}>Bearbeiten</button>${event.expense_id ? html`<button type="button" class="secondary" data-action="unlink" @click=${() => void this.unlinkTankEventLink(event)}>Verknüpfung lösen</button>` : ""}<button type="button" class="danger" data-action="delete" @click=${() => void this.removeTankEvent(event)}>Löschen</button></span></article>`)}</div>${this.renderFuelImportDialog()}</div>`;
  }
  private renderFuelImportDialog() {
    return html`<dialog class="fuel-import-dialog" @cancel=${(event: Event) => { event.preventDefault(); this.closeFuelImportDialog(); }}><form @submit=${(event: SubmitEvent) => event.preventDefault()}><h3>Aus Kosten übernehmen</h3><p class="muted">Vorhandene Kraftstoffausgaben des Fahrzeugs. Bereits übernommene Einträge sind sichtbar, aber nicht erneut auswählbar.</p><div class="fuel-expense-list">${this.fuelExpenses.length ? this.fuelExpenses.map((expense) => html`<article><div><strong>${expense.occurred_on || expense.occurred_at.slice(0, 10)}${expense.occurred_time ? ` · ${expense.occurred_time}` : ""}</strong><span>${expense.fuel_liters == null ? "Liter fehlen" : `${expense.fuel_liters.toFixed(3)} l`} · ${expense.fuel_price_per_liter == null ? "Literpreis fehlt" : `${expense.fuel_price_per_liter.toFixed(3)} €/l`} · ${(expense.amount_minor / 100).toFixed(2)} €</span><span>${expense.note || ""}${expense.tank_event_id ? " · Bereits übernommen" : ""}</span></div><button type="button" ?disabled=${Boolean(expense.tank_event_id)} @click=${() => this.importFuelExpense(expense)}>${expense.tank_event_id ? "Bereits übernommen" : "Übernehmen"}</button></article>`) : html`<p class="muted">Keine Kraftstoffausgaben gefunden.</p>`}</div><div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeFuelImportDialog()}>Abbrechen</button></div></form></dialog>`;
  }
  private renderModule(module: JournalModuleId, lang: ReturnType<typeof messages>, trip: Trip, content: { overview: unknown; drives: unknown; stays: unknown; expenses: unknown; map: unknown; gpx: unknown; pdf: unknown; tankbook: unknown }, counts: Partial<Record<JournalModuleId, number>>) {
    const labels: Record<JournalModuleId, [string, string]> = {
      overview: [lang.journalOverview ?? "Trip overview", "▣"],
      drives: [lang.journalDrives ?? "Drives and interruptions", "↔"],
      stays: [lang.placesAndStays ?? "Places & stays", "●"],
      expenses: [lang.expenses, "€"],
      map: [lang.mapTitle ?? "Travel map", "⌖"],
      gpx: [lang.gpxImport, "⇧"],
      pdf: [lang.pdfExportTitle, "▤"],
      tankbook: [lang.module_tankbook ?? "Fuel log", "⛽"],
    };
    const [title, icon] = labels[module];
    const values: Record<string, unknown> = content;
    return this.section(title, icon, counts[module], values[module]);
  }
  private renderDriveDeleteDialog(lang: ReturnType<typeof messages>) {
    const drive = this.deletingDrive;
    const text = driveDeleteMessages(this.hass);
    return html`<dialog class="drive-delete-dialog" @cancel=${(event: Event) => { event.preventDefault(); this.closeDriveDeleteDialog(); }}><form method="dialog" @submit=${(event: SubmitEvent) => { event.preventDefault(); void this.confirmDriveDelete(); }}><h3>${text.title}</h3>${drive ? html`<p>${text.question}</p><dl><dt>${text.date}</dt><dd>${formatDateTime(drive.started_at, this.hass)}${drive.ended_at ? ` → ${formatDateTime(drive.ended_at, this.hass)}` : ""}</dd><dt>${lang.distance}</dt><dd>${(drive.distance_m / 1000).toFixed(1)} km</dd></dl><p class="muted">${text.effects}</p>` : ""}<div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeDriveDeleteDialog()}>${lang.cancel}</button><button type="submit" class="danger" ?disabled=${this.driveDeleting}>${this.driveDeleting ? lang.saving : text.confirm}</button></div></form></dialog>`;
  }
  private tripStatus(trip: Trip) {
    const status = statusLabel(trip.status, this.hass);
    if (trip.status !== "completed") return status;
    const de = this.hass?.locale?.language?.startsWith("de");
    return status + " · " + (trip.journal_completed_at
      ? (de ? "Einträge vollständig" : "Entries complete")
      : (de ? "Einträge offen" : "Entries pending"));
  }
  private renderPicker(lang: ReturnType<typeof messages>) {
    const trips = this.overview?.trips ?? [];
    return html`<section class="entry" aria-label=${lang.journalSelect ?? "Reise auswählen"}><label class="picker-label">${lang.journalSelect ?? "Reise auswählen"}<select aria-label=${lang.journalSelect ?? "Reise auswählen"} .value=${this.selectedTripId} ?disabled=${!trips.length || this.loading} @change=${(event: Event) => { this.selectedTripId = (event.currentTarget as HTMLSelectElement).value; this.requestUpdate(); }}><option value="">${lang.journalChoose ?? "Bitte auswählen …"}</option>${trips.map((trip) => html`<option value=${trip.id}>${trip.title} · ${this.tripStatus(trip)} · ${formatTripPeriod(trip, this.hass)}</option>`)}</select></label><div class="actions"><button type="button" @click=${() => void this.openTrip() } ?disabled=${!this.selectedTripId || this.loading}>${lang.journalOpen ?? "Reise öffnen"}</button><button type="button" class="secondary" @click=${() => this.openTripCreateDialog()}>${lang.newTrip}</button></div><camper-travel-journal-manager-card .config=${{ vehicle_id: this.vehicleId, journal_section: "trip-create" }} .hass=${this.hass} @trip-created=${(event: Event) => void this.onTripCreated(event)}></camper-travel-journal-manager-card></section>`;
  }
  private renderOpenTrip(lang: ReturnType<typeof messages>, trip: Trip) {
    const snapshot = this.detail;
    const home = this.hass?.locale?.language?.startsWith("de") ? "Zuhause" : "Home";
    const confirmed = (snapshot?.stops ?? []).filter((stop) => stop.confirmed !== false);
    const overnights = confirmed.filter((stop) => overnightKinds.has(stop.place_kind || stop.place_type || stop.stop_type));
    const km = (snapshot?.drives ?? []).reduce((sum, drive) => sum + drive.distance_m, 0) / 1000;
    const expense = snapshot?.expense_summary;
    const total = expense?.mixed_currency ? lang.mixedCurrency : expense?.total_minor !== undefined && expense.currency ? formatMoneyMinor(expense.total_minor, expense.currency, this.hass) : formatMoneyMinor(0, "EUR", this.hass);
    const manager = (section: string) => html`<camper-travel-journal-manager-card .config=${{ vehicle_id: this.vehicleId, trip_id: trip.id, journal_section: section, modules: orderedJournalModules(this.config.modules, this.config.module_order) }} .hass=${this.hass}></camper-travel-journal-manager-card>`;
    const map = html`<camper-travel-journal-map-card .config=${{ vehicle_id: this.vehicleId, trip_id: trip.id }} .hass=${this.hass}></camper-travel-journal-map-card>`;
    const interruptions = snapshot?.interruptions ?? [];
    const timeline = [...(snapshot?.drives ?? [])].sort((left, right) => left.started_at.localeCompare(right.started_at)).flatMap((drive) => {
      const following = interruptions.find((item) => item.previous_drive_id === drive.id);
      const assigned = (snapshot?.stops ?? []).find((stop) => stop.id === following?.existing_place_id);
      return [html`<article class="drive-item"><div class="drive-heading"><strong>${lang.drive ?? "Fahrt"}</strong><button type="button" class="drive-delete-icon" aria-label=${lang.driveDelete ?? "Fahrt löschen"} title=${lang.driveDelete ?? "Fahrt löschen"} ?disabled=${this.driveDeleting} @click=${() => this.openDriveDeleteDialog(drive)}>🗑️</button></div><span>${formatDateTime(drive.started_at, this.hass)} → ${drive.ended_at ? formatDateTime(drive.ended_at, this.hass) : (lang.notAvailable ?? "Nicht verfügbar")}</span><span>${(drive.distance_m / 1000).toFixed(1)} km · ${drive.duration_seconds ? formatDuration(drive.duration_seconds, this.hass) : "–"} · ${drive.source === "gpx" ? (lang.sourceGpx ?? "GPX-importiert") : drive.source === "manual" ? lang.sourceManual : lang.sourceGps}</span></article>`, ...(following ? [html`<article class="interruption-item"><strong>${following.status === "pause" ? (lang.drivePause ?? "Fahrtpause") : following.status === "ignored" ? (lang.interruptionIgnored ?? "Ignoriert") : assigned ? `${lang.assignedStay ?? "Aufenthalt"}: ${assigned.name}` : (lang.interruptionUnassigned ?? "Nicht zugeordnet")}</strong><span>${formatDateTime(following.started_at, this.hass)} → ${formatDateTime(following.ended_at, this.hass)} · ${formatDuration(following.duration_seconds, this.hass)}</span>${following.status === "unassigned" ? html`<button type="button" class="compact-action" @click=${() => this.openInterruptionDialog(following)}>${lang.assignStay ?? "Aufenthalt zuordnen"}</button>` : ""}</article>`] : [])];
    });
    const moduleContent = {
      overview: html`<div class="metric-grid"><div><span>${lang.distance}</span><strong>${km.toFixed(1)} km</strong></div><div><span>${lang.drives}</span><strong>${snapshot?.drives.length ?? 0}</strong></div><div><span>${lang.stops}</span><strong>${confirmed.filter((stop) => !overnightKinds.has(stop.place_kind || stop.place_type || stop.stop_type)).length}</strong></div><div><span>${lang.overnights ?? "Übernachtungsplätze"}</span><strong>${overnights.length}</strong></div><div><span>${lang.costs}</span><strong>${total}</strong></div></div>`,
      drives: html`${timeline.length ? timeline : html`<p class="muted">${lang.noDrives ?? "Keine Fahrten erfasst."}</p>`}`,
      stays: html`<p class="muted">${lang.journalStopsHint ?? "Bestätigte Aufenthalte dieser Reise."}</p>${manager("places")}`,
      expenses: html`${manager("expenses")}`,
      map,
      gpx: html`${manager("gpx")}`,
      pdf: html`${manager("pdf")}`,
      tankbook: this.renderTankbook(lang),
    };
    const modules = orderedJournalModules(this.config.modules, this.config.module_order);
    const moduleCounts: Partial<Record<JournalModuleId, number>> = {
      drives: (snapshot?.drives.length ?? 0) + interruptions.length,
      stays: confirmed.length,
      expenses: snapshot?.expenses?.length ?? 0,
      tankbook: this.tankbook?.events.length ?? 0,
    };
    return html`<header class="trip-header"><div><p class="eyebrow">${lang.journalOpenTrip ?? "Geöffnete Reise"}</p><h2>${trip.title}</h2><p class="muted">${[trip.route_start || home, ...[trip.destination, ...confirmed.filter(stop => stop.place_type === "destination").map(stop => stop.name === "GPS-Stopp" && stop.address ? stop.address.split(",")[0] : stop.name)].filter(Boolean), trip.route_end || home].join(" → ")} · ${formatTripPeriod(trip, this.hass)} · ${this.tripStatus(trip)}${this.vehicleName ? ` · ${this.vehicleName}` : ""}</p><div class="trip-management" @trip-switch=${() => this.closeTrip()}>${manager("trip-actions")}</div></div></header>
      <div class="drive-management">
        <camper-travel-journal-drive-management .hass=${this.hass} .vehicleId=${this.vehicleId} .vehicles=${this.vehicles}
          .trip=${trip} mode="suggestions" .revision=${this.driveRevision}></camper-travel-journal-drive-management>
      </div>
      ${modules.map((module) => this.renderModule(module, lang, trip, moduleContent, moduleCounts))}
      ${this.error ? html`<p class="error" role="alert">${this.error}</p>` : ""}${this.loading ? html`<p class="muted" role="status">${lang.loading}</p>` : ""}
      <dialog class="interruption-dialog" @cancel=${(event: Event) => { event.preventDefault(); this.closeInterruptionDialog(); }}><form method="dialog" @submit=${(event: SubmitEvent) => { event.preventDefault(); void this.saveInterruption(); }}><h3>${lang.assignStay ?? "Aufenthalt zuordnen"}</h3><p class="muted">${this.interruptionDialog ? `${formatDateTime(this.interruptionDialog.started_at, this.hass)} → ${formatDateTime(this.interruptionDialog.ended_at, this.hass)}` : ""}</p><label>${lang.interruptionAction ?? "Aktion"}<select .value=${this.interruptionAction} @change=${(event: Event) => { this.interruptionAction = (event.currentTarget as HTMLSelectElement).value as typeof this.interruptionAction; this.requestUpdate(); }}>${["fuel_stop","overnight","destination","break_stop"].map(kind => html`<option value=${kind} ?selected=${this.interruptionAction === kind}>${placeCategoryLabel(kind, this.hass)}</option>`)}<option value="ignored">${lang.interruptionIgnored ?? "Als nicht relevant markieren"}</option></select></label>${this.interruptionAction !== "ignored" && this.interruptionAction !== "pause" ? html`<label>${lang.existingPlace ?? "Bestehender Ort"}<select .value=${this.interruptionPlaceId} @change=${(event: Event) => { this.interruptionPlaceId = (event.currentTarget as HTMLSelectElement).value; this.requestUpdate(); }}><option value="">${lang.createNewPlace ?? "Neuen Eintrag erstellen …"}</option>${confirmed.map((place) => html`<option value=${place.id}>${place.name} · ${formatDateTime(place.arrived_at || place.occurred_at, this.hass)} · ${place.address || ""}</option>`)}</select></label>${!this.interruptionPlaceId ? html`<input aria-label=${lang.placeName} placeholder=${lang.placeName} .value=${this.interruptionName} @input=${(event: InputEvent) => this.interruptionName = (event.currentTarget as HTMLInputElement).value}><input aria-label=${lang.placeAddress} placeholder=${lang.placeAddress} .value=${this.interruptionAddress} @input=${(event: InputEvent) => this.interruptionAddress = (event.currentTarget as HTMLInputElement).value}><input aria-label=${lang.placeWebsite ?? "Webseite"} type="url" placeholder=${lang.placeWebsite ?? "Webseite (optional)"} .value=${this.interruptionWebsite} @input=${(event: InputEvent) => this.interruptionWebsite = (event.currentTarget as HTMLInputElement).value}><textarea aria-label=${lang.placeDescription} placeholder=${lang.placeDescription} .value=${this.interruptionDescription} @input=${(event: InputEvent) => this.interruptionDescription = (event.currentTarget as HTMLTextAreaElement).value}></textarea>` : ""}` : ""}<div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeInterruptionDialog()}>${lang.cancel}</button><button type="submit" ?disabled=${this.interruptionSaving}>${this.interruptionSaving ? lang.saving : lang.save}</button></div></form></dialog>`;
  }
  private vehicleName = "";
  render() {
    const lang = messages(this.hass);
    const driveLang = driveMessages(this.hass);
    const trip = this.trip();
    const count = this.overview?.drive_counts?.unassigned;
    const navigation = html`<div class="drive-navigation">
        <button class="secondary" type="button" aria-expanded=${this.historyOpen} @click=${() => { this.historyOpen = !this.historyOpen; this.requestUpdate(); }}>
          ${this.historyOpen ? driveLang.close + " · " + driveLang.history : count ? driveLang.unassigned + " · " + count : driveLang.history}
        </button>
        ${count === 0 && !this.historyOpen ? html`<span class="muted">${driveLang.noFree}</span>` : ""}
      </div>`;
    return html`<ha-card><h1>${lang.title}</h1>
      ${trip || this.historyOpen ? navigation : ""}
      ${this.historyOpen ? html`<div class="drive-management"><camper-travel-journal-drive-management .hass=${this.hass}
        .vehicleId=${this.vehicleId} .vehicles=${this.vehicles} .revision=${this.driveRevision}
        @drive-trip-created=${(event: Event) => void this.onDriveTripCreated(event)}></camper-travel-journal-drive-management></div>`
        : !trip ? this.renderPicker(lang) : this.renderOpenTrip(lang, trip)}
      ${!trip && !this.historyOpen ? navigation : ""}
      ${this.error && !trip ? html`<p class="error" role="alert">${this.error}</p>` : ""}
      ${this.loading && !trip ? html`<p class="muted" role="status">${lang.loading}</p>` : ""}
    </ha-card>${this.renderDriveDeleteDialog(lang)}`;
  }
}

JournalCard.styles = [TravelCard.styles, css`
  .drive-navigation { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 0 18px 8px; }
  .drive-management { padding: 8px 18px 12px; min-width: 0; }
  @media (max-width: 600px) { .drive-navigation, .drive-management { padding-inline: 14px; } }
  :host { min-width: 0; } ha-card { padding: 0; overflow: hidden; } h1 { margin: 0; padding: 14px 18px 8px; font-size: 1.35rem; } h2 { margin: 0; } .entry, .trip-header { padding: 8px 18px 16px; } .entry { text-align: left; } .picker-label { display: grid; gap: 6px; text-align: left; margin: 0; } select, input, textarea { box-sizing: border-box; min-width: 0; width: 100%; border: 1px solid var(--divider-color); border-radius: 8px; padding: 9px; background: var(--card-background-color); color: var(--primary-text-color); font: inherit; } select, button { min-height: 44px; } .trip-header { display: flex; justify-content: space-between; gap: 14px; align-items: start; border-block: 1px solid var(--divider-color); background: var(--secondary-background-color); } .eyebrow { margin: 0 0 4px; color: var(--secondary-text-color); font-size: .78rem; text-transform: uppercase; letter-spacing: .04em; } .muted { color: var(--secondary-text-color); } .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; } .form-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(9rem,1fr)); gap: 10px; align-items: end; } .form-grid label { display: grid; gap: 5px; text-align: left; } .new-trip { margin-top: 16px; padding: 14px; border: 1px solid var(--divider-color); border-radius: 10px; text-align: left; } .journal-section { border-bottom: 1px solid var(--divider-color); } .journal-section details { padding: 0 18px; } .journal-section summary { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 0; cursor: pointer; list-style: none; } .journal-section summary::-webkit-details-marker { display:none; } .section-title { display: flex; gap: 9px; align-items: center; } .section-title span { color: var(--primary-color); width: 1.2em; text-align: center; } .count { color: var(--secondary-text-color); } .section-content { padding: 0 0 16px; min-width: 0; } .metric-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(7rem,1fr)); gap: 8px; } .metric-grid > div { min-width: 0; padding: 10px; border-radius: 9px; background: var(--secondary-background-color); } .metric-grid span, .metric-grid strong { display: block; min-width: 0; overflow-wrap: anywhere; word-break: normal; } .metric-grid span { color: var(--secondary-text-color); font-size: .78rem; line-height: 1.2; } .metric-grid strong { margin-top: 3px; } .drive-item, .interruption-item { display: grid; gap: 3px; padding: 10px; margin-bottom: 7px; border-radius: 8px; background: var(--secondary-background-color); } .interruption-item { border-inline-start: 4px solid var(--warning-color, #f57c00); } camper-travel-journal-manager-card, camper-travel-journal-map-card { display: block; min-width: 0; } button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; } @media (max-width: 600px) { h1 { padding: 12px 14px 6px; } .entry, .trip-header { padding: 6px 14px 12px; } .trip-header { flex-direction: column; } .trip-header button { width: 100%; } .entry .actions { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); } .entry .actions button { min-width: 0; white-space: normal; } .journal-section details { padding-inline: 14px; } .form-grid { grid-template-columns: 1fr; } .metric-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
  .compact-action { justify-self: start; padding: 5px 8px; font-size: .85em; }
  .drive-heading { display:flex; justify-content:space-between; align-items:center; gap:8px; }
  .drive-delete-icon { min-height:32px; min-width:32px; padding:4px; border-radius:50%; color:var(--secondary-text-color); background:transparent; font-size:1rem; line-height:1; }
  .drive-delete-icon:hover, .drive-delete-icon:focus-visible { color:var(--error-color,#c62828); background:var(--secondary-background-color); }
  .drive-delete-dialog { width:min(34rem,calc(100vw - 2rem)); max-width:calc(100vw - 2rem); padding:0; border:0; border-radius:12px; color:var(--primary-text-color); background:var(--card-background-color); }
  .drive-delete-dialog::backdrop { background:rgb(0 0 0 / .5); }
  .drive-delete-dialog form { display:grid; gap:12px; padding:18px; }
  .drive-delete-dialog dl { display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px 12px; margin:0; }
  .drive-delete-dialog dt { color:var(--secondary-text-color); }
  .drive-delete-dialog dd { margin:0; }
  .danger { color:var(--text-primary-color,#fff); background:var(--error-color,#c62828); }
  @media(max-width:650px) { .drive-delete-dialog { width:calc(100vw - 1rem); max-width:calc(100vw - 1rem); } .drive-delete-dialog .dialog-actions { flex-direction:column-reverse; } .drive-delete-dialog .dialog-actions button { width:100%; } }
  dialog { max-width: min(32rem, calc(100vw - 2rem)); width: calc(100% - 2rem); max-height: calc(100dvh - 2rem); overflow: hidden; border: 0; border-radius: 12px; padding: 0; color: var(--primary-text-color); background: var(--card-background-color); }
  dialog::backdrop { background: rgb(0 0 0 / .48); }
  dialog form { display: grid; gap: 12px; padding: 18px; max-height: calc(100dvh - 2rem); overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; }
  dialog label { display: grid; gap: 5px; }
  dialog textarea { min-height: 4rem; }
  .dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px; }
  .tankbook { display:grid; gap:12px; min-width:0; }
  .fuel-import-dialog { width:min(38rem,calc(100vw - 1rem)); max-width:calc(100vw - 1rem); max-height:calc(100dvh - 1rem); overflow:hidden; border:0; border-radius:12px; padding:0; color:var(--primary-text-color); background:var(--card-background-color); }
  .fuel-import-dialog::backdrop { background:rgb(0 0 0 / .48); }
  .fuel-import-dialog form { display:grid; gap:12px; padding:16px; max-height:calc(100dvh - 1rem); overflow-y:auto; overscroll-behavior:contain; scrollbar-gutter:stable; }
  .fuel-expense-list { display:grid; gap:8px; }
  .fuel-expense-list article { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:10px; border-radius:9px; background:var(--secondary-background-color); }
  .fuel-expense-list article > div { display:grid; gap:3px; min-width:0; }
  .fuel-expense-list span { color:var(--secondary-text-color); overflow-wrap:anywhere; }
  .tankbook-form { display:grid; gap:8px; padding:12px; border:1px solid var(--divider-color); border-radius:10px; }
  .tankbook-form fieldset { border:0; padding:0; margin:0; min-width:0; }
  .tankbook-form [aria-invalid="true"] { border-color:var(--error-color,#c62828); }
  .tankbook-form .tankbook-status:empty { display:none; }
  .tankbook-form .actions button { white-space:normal; }
  .tankbook-event, .tankbook-interval { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:10px; margin-top:7px; border-radius:9px; background:var(--secondary-background-color); }
  .tankbook-event > div, .tankbook-interval { display:grid; gap:3px; min-width:0; }
  .tankbook-event span, .tankbook-interval span { color:var(--secondary-text-color); font-size:.88em; overflow-wrap:anywhere; }
  .full-width { grid-column:1/-1; }
  @media(max-width:600px) { .tankbook-event { flex-direction:column; } .tankbook-event .actions { width:100%; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; } .tankbook-event .actions button { min-height:44px; min-width:0; white-space:normal; line-height:1.2; } .tankbook-event .actions [data-action="edit"] { grid-column:1/-1; } .tankbook-event .actions .danger { color:var(--error-color,#c62828); background:transparent; border:1px solid var(--error-color,#c62828); } .fuel-expense-list article { flex-direction:column; } .fuel-expense-list article button { width:100%; } }
`] as any;
defineOnce("camper-travel-journal-journal-card", JournalCard);
