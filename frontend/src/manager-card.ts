import { live } from "lit/directives/live.js";
import { css, html } from "lit";
import { TravelCard, defineOnce } from "./base-card";
import { acceptStopSuggestion, analyzeGPX, assignInterruption, createExpense, createManualDrive, createStop, createStopFromInterruption, createTrip, deleteDrive, deleteExpense, deleteManualDrive, deleteRating, deleteStop, deleteTrip, dismissStopSuggestion, exportPdf, generateStopSuggestions, importGPX, linkDrives, list, listVehicles, transition, unlinkDrive, updateExpense, updateManualDrive, updateOvernight, updateRating, updateStop, updateTrip, type Drive, type Expense, type GPXPreview, type Snapshot, type StopSuggestion, type TripInterruption } from "./api";
import { notifyExpensesChanged, notifyTravelChanged } from "./expense-events";
import { driveMessages } from "./drive-management-i18n";
import { categoryLabel, EXPENSE_CATEGORIES, EXPENSE_SERVICE_IDS, formatDate, formatDateTime, formatDuration, formatMoneyMinor, formatTime, formatTripPeriod, isExpenseCategory, messages, normalizeExpenseCategory, parseAmountMinor, placeCategoryLabel, serviceLabel, statusLabel, type ExpenseCategory } from "./i18n";
import { ACTIVE_TRIP_CHANGED_EVENT, publishActiveTrip, readActiveTrip, type TripContextDetail } from "./trip-context";
import { fuelPayload, updateFuelInput, type FuelField, type FuelInputs } from "./fuel";

export class ManagerCard extends TravelCard {
  private routeStart = "";
  private routeEnd = "";
  private expensePlace = "";
  private fixedPlace = false;
  private matchExpensePlace() {
    if (this.fixedPlace) return;
    const matches = (this.snapshot?.stops ?? []).filter(place => {
      const start = this.placeLocalDateTime(place.arrived_at || place.occurred_at).slice(0,10);
      const end = place.departed_at ? this.placeLocalDateTime(place.departed_at).slice(0,10) : this.todayLocalDate();
      if (start > this.expenseDate || end < this.expenseDate) return false;
      const kind = place.place_kind || place.place_type || place.stop_type;
      return this.category === "fuel" ? kind === "fuel_stop" : this.category === "camping"
        ? ["overnight","rv_site","campsite","wild_camp"].includes(kind)
        : this.category === "activities" && kind === "destination";
    });
    this.expensePlace = matches.length === 1 ? matches[0].id : "";
  }
  private get de() { return this.hass?.locale?.language?.startsWith("de"); }
  private get home() { return this.de ? "Zuhause" : "Home"; }
  private defaultTitle() {
    const date = this.tripStartDate || this.todayLocalDate();
    return this.de ? "Reise ab " + date.split("-").reverse().join(".") : "Trip from " + date;
  }
  private routeFields() {
    return html`<details><summary>${this.routeStart || this.home} → ${this.routeEnd || this.home}</summary>
      <label>Start<input placeholder=${this.home} .value=${this.routeStart} @input=${(e: InputEvent) => {
        this.routeStart = (e.target as HTMLInputElement).value; this.markEditorDirty();
      }}></label>
      <label>${this.de ? "Reiseende" : "End"}<input placeholder=${this.home} .value=${this.routeEnd} @input=${(e: InputEvent) => {
        this.routeEnd = (e.target as HTMLInputElement).value; this.markEditorDirty();
      }}></label>
      <small>${this.de ? "Leeres Feld für Zuhause. Abweichenden Start oder Abschluss manuell auslösen." : "Leave blank for home. Use manual controls for custom endpoints."}</small>
    </details>`;
  }
  private placeLabel(place: Snapshot["stops"][number]) {
    const position = (this.snapshot?.stops ?? []).findIndex(item => item.id === place.id) + 1;
    return [position + ". " + place.name, placeCategoryLabel(place.place_type, this.hass),
      formatDateTime(place.arrived_at || place.occurred_at, this.hass), place.address].filter(Boolean).join(" · ");
  }
  private async setKind(place: Snapshot["stops"][number], kind: string, tripId: string) {
    if (!this.hass || this.placeSaving) return;
    this.placeSaving = true;
    this.requestUpdate();
    try {
      await updateStop(this.hass, this.vehicleId, place.id, { place_type: kind });
      await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId }));
    } catch { this.fail(messages(this.hass).loadError); }
    finally { this.placeSaving = false; this.requestUpdate(); }
  }
  private placeOptions(current: string) {
    const kinds = ["fuel_stop", "overnight", "destination", "break_stop"];
    if (current && !kinds.includes(current)) kinds.push(current);
    return kinds.map(kind => html`<option value=${kind} ?selected=${kind === current}>${placeCategoryLabel(kind, this.hass)}</option>`);
  }
  private editorKind: "trip-create" | "trip-edit" | "drive-create" | "drive-edit" | "place-create" | "place-edit" | "expense-create" | "expense-edit" | "rating-edit" | "" = "";
  private editorTripId = "";
  private editorDirty = false;
  private discardPrompt = false;
  private tripSaving = false;
  private ratingSaving = false;
  private snapshot?: Snapshot; private loadError = ""; private actionError = "";
  private tripTitle = ""; private destination = ""; private tripStartDate = ""; private tripEndDate = "";
  private editingTripId = ""; private editingTripTitle = ""; private editingDestination = ""; private editingStartDate = ""; private editingEndDate = "";
  private confirmingTripId = ""; private deletingTrip?: Snapshot["trips"][number]; private confirmingExpenseId = ""; private amount = ""; private category: ExpenseCategory = EXPENSE_CATEGORIES[0]; private expenseDate = ""; private expenseTime = ""; private expenseTimeEnabled = false;
  private activeTripId = ""; private selected = ""; private editingExpenseId = ""; private editingAmount = ""; private editingCategory = "other"; private expenseNote = ""; private editingExpenseNote = ""; private editingExpenseDate = ""; private editingExpenseTime = ""; private editingExpenseTimeEnabled = false; private expenseSavingId = "";
  private expenseServices: string[] = []; private editingExpenseServices: string[] = [];
  private fuel: FuelInputs = { amount: "", liters: "", price: "" }; private editingFuel: FuelInputs = { amount: "", liters: "", price: "" }; private fuelManual = new Set<FuelField>(); private editingFuelManual = new Set<FuelField>();
  private manualOccurredAt = ""; private manualStartLocation = ""; private manualEndLocation = ""; private manualDistanceKm = ""; private manualDurationMinutes = ""; private manualSaving = false;
  private editingDriveId = ""; private editingDriveOccurredAt = ""; private editingDriveStartLocation = ""; private editingDriveEndLocation = ""; private editingDriveDistanceKm = ""; private editingDriveDurationMinutes = ""; private driveSavingId = ""; private deletingDrive?: Drive; private deletingDriveTripId = "";
  private gpxContent = ""; private gpxName = ""; private gpxPreview?: GPXPreview; private gpxSelected = new Set<string>(); private gpxTripId = ""; private gpxBusy = false; private gpxError = "";
  private pdfBusyTripId = "";
  private vehicleName = "";
  private placeName = ""; private placeType = "other"; private placeArrived = ""; private placeDeparted = ""; private placeLatitude = ""; private placeLongitude = ""; private placeDescription = ""; private placeAddress = ""; private placeWebsite = ""; private placeSaving = false;
  private editingPlaceId = ""; private confirmingPlaceId = ""; private ratingPlaceId = ""; private ratingOverall = ""; private ratingAccess = ""; private ratingSpace = ""; private ratingFacilities = ""; private ratingSurroundings = ""; private ratingText = "";
  private interruptionDriveId = ""; private interruptionId = "";
  private suggestionEditingId = ""; private suggestionName = "GPS-Stopp"; private suggestionType = "other"; private suggestionsBusy = false; private suggestionStatus = "";
  private embeddedTripId() { return this.config.trip_id ?? ""; }
  private embeddedSection() { return this.config.journal_section ?? "all"; }
  private readonly onActiveTripChanged = (event: Event) => {
    const detail = (event as CustomEvent<TripContextDetail>).detail;
    if (detail?.vehicleId !== this.vehicleId || detail.tripId === this.activeTripId) return;
    this.activeTripId = detail.tripId;
    this.selected = "";
    void this.refresh();
  };
  private async refreshSuggestions(tripId: string) {
    if (!this.hass || this.suggestionsBusy) return;
    this.suggestionsBusy = true; this.suggestionStatus = ""; this.actionError = ""; this.requestUpdate();
    try {
      const result = await generateStopSuggestions(this.hass, this.vehicleId, tripId);
      if (await this.refreshAfterWrite()) {
        const count = this.snapshot?.stop_suggestions?.length ?? result.suggestions.length;
        this.suggestionStatus = count ? `Vorschläge aktualisiert: ${count}` : "Keine neuen offenen Vorschläge";
      }
    } catch { this.fail(messages(this.hass).loadError); }
    finally { this.suggestionsBusy = false; this.requestUpdate(); }
  }
  private async acceptSuggestion(suggestion: StopSuggestion, tripId: string) { if (!this.hass) return; if (this.suggestionEditingId !== suggestion.id) { this.suggestionEditingId = suggestion.id; this.suggestionName = "GPS-Stopp"; this.suggestionType = "break_stop"; this.requestUpdate(); return; } try { await acceptStopSuggestion(this.hass, this.vehicleId, suggestion.id, tripId, this.suggestionName, this.suggestionType); this.suggestionEditingId = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).loadError); } }
  private async dismissSuggestion(suggestion: StopSuggestion, tripId: string) { if (!this.hass) return; try { await dismissStopSuggestion(this.hass, this.vehicleId, suggestion.id); await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).loadError); } }
  private resetPlaceForm() { this.placeName = ""; this.placeType = "break_stop"; this.placeArrived = ""; this.placeDeparted = ""; this.placeLatitude = ""; this.placeLongitude = ""; this.placeDescription = ""; this.placeAddress = ""; this.placeWebsite = ""; this.editingPlaceId = ""; this.interruptionDriveId = ""; this.interruptionId = ""; }
  private nowLocalDateTime() { const date = new Date(); const pad = (value: number) => String(value).padStart(2, "0"); return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`; }
  private todayLocalDate() { return this.nowLocalDateTime().slice(0, 10); }
  private openEditor(kind: typeof this.editorKind, tripId: string) { this.editorKind = kind; this.editorTripId = tripId; this.editorDirty = false; this.discardPrompt = false; this.actionError = ""; this.requestUpdate(); }
  private markEditorDirty() { this.editorDirty = true; this.discardPrompt = false; }
  private closeEditor(force = false) { if (!force && this.editorDirty) { this.discardPrompt = true; this.requestUpdate(); return; } this.editorKind = ""; this.editorTripId = ""; this.editorDirty = false; this.discardPrompt = false; this.actionError = ""; this.requestUpdate(); }
  private async onEditorUpdated() { const dialog = this.renderRoot.querySelector("dialog.editor-dialog") as HTMLDialogElement | null; if (dialog && !dialog.open) dialog.showModal(); }
  protected updated() { void this.onEditorUpdated(); this.syncTripDeleteDialog(); this.syncDriveDeleteDialog(); }
  private syncDriveDeleteDialog() {
    const dialog = this.renderRoot.querySelector("dialog.drive-delete-dialog") as HTMLDialogElement | null;
    if (!dialog) return;
    if (this.deletingDrive && !dialog.open) dialog.showModal();
    if (!this.deletingDrive && dialog.open) dialog.close();
  }
  private syncTripDeleteDialog() {
    const dialog = this.renderRoot.querySelector("dialog.trip-delete-dialog") as HTMLDialogElement | null;
    if (!dialog) return;
    if (this.deletingTrip && !dialog.open) dialog.showModal();
    if (!this.deletingTrip && dialog.open) dialog.close();
  }
  private placePayload() { const parse = (value: string) => value.trim() ? Number(value.replace(",", ".")) : undefined; return { name: this.placeName.trim(), place_type: this.placeType, category: this.placeType, drive_id: this.interruptionDriveId || undefined, occurred_at: new Date(this.placeArrived).toISOString(), arrived_at: new Date(this.placeArrived).toISOString(), departed_at: this.placeDeparted ? new Date(this.placeDeparted).toISOString() : undefined, latitude: parse(this.placeLatitude), longitude: parse(this.placeLongitude), address: this.placeAddress, description: this.placeDescription }; }
  private editPlace(place: Snapshot["stops"][number]) { this.editingPlaceId = place.id; this.placeName = place.name; this.placeType = place.place_type || place.stop_type; this.placeArrived = place.arrived_at ? this.placeLocalDateTime(place.arrived_at) : this.placeLocalDateTime(place.occurred_at); this.placeDeparted = place.departed_at ? this.placeLocalDateTime(place.departed_at) : ""; this.placeLatitude = place.latitude == null ? "" : String(place.latitude); this.placeLongitude = place.longitude == null ? "" : String(place.longitude); this.placeDescription = place.description || ""; this.placeAddress = place.address || ""; this.placeWebsite = place.website_url || ""; this.openEditor("place-edit", this.activeTripId); }
  private placeLocalDateTime(value: string) { const date = new Date(value); const pad = (n: number) => String(n).padStart(2, "0"); return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`; }
  private async assignExistingInterruption(interruption: TripInterruption, placeId = interruption.existing_place_id || "") {
    if (!this.hass || !placeId || this.placeSaving) return;
    this.placeSaving = true;
    try {
      const place = (this.snapshot?.stops ?? []).find((item) => item.id === placeId);
      const category = place?.place_kind || place?.place_type || place?.stop_type;
      const candidate = interruption.existing_places?.find((item) => item.id === placeId);
      const candidateCategory = candidate?.place_kind || candidate?.place_type || candidate?.stop_type;
      await assignInterruption(this.hass, this.vehicleId, this.activeTripId, interruption.id, ["campsite", "rv_site", "wild_camp", "overnight"].includes(category || candidateCategory || "") ? "overnight" : "stop", placeId);
      await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId: this.activeTripId }));
    } catch { this.fail(messages(this.hass).placeSaveError ?? messages(this.hass).loadError); }
    finally { this.placeSaving = false; this.requestUpdate(); }
  }
  private startInterruption(interruption: TripInterruption) {
    this.editingPlaceId = ""; this.interruptionId = interruption.id; this.interruptionDriveId = interruption.previous_drive_id;
    this.placeName = ""; this.placeType = "break_stop"; this.placeArrived = this.placeLocalDateTime(interruption.started_at); this.placeDeparted = this.placeLocalDateTime(interruption.ended_at);
    const point = interruption.previous_end_point;
    this.placeLatitude = point ? String(point.latitude) : ""; this.placeLongitude = point ? String(point.longitude) : "";
    this.placeDescription = ""; this.placeAddress = ""; this.placeWebsite = ""; this.selected = this.activeTripId; this.openEditor("place-create", this.activeTripId);
  }
  private async savePlace(tripId: string) { if (!this.hass || this.placeSaving || !this.placeArrived) return this.fail(messages(this.hass).placeSaveError ?? messages(this.hass).dateInvalid); this.placeSaving = true; if (!this.placeName.trim()) this.placeName = placeCategoryLabel(this.placeType, this.hass); try { const payload = this.placePayload(); let placeId = this.editingPlaceId; if (placeId) await updateStop(this.hass, this.vehicleId, placeId, payload); else if (this.interruptionId) placeId = (await createStopFromInterruption(this.hass, this.vehicleId, tripId, this.interruptionId, { name: this.placeName.trim(), place_type: this.placeType, overnight: ["campsite", "rv_site", "wild_camp", "overnight"].includes(this.placeType), address: this.placeAddress.trim(), description: this.placeDescription.trim(), website_url: this.placeWebsite.trim() || undefined })).stop_id; else placeId = (await createStop(this.hass, this.vehicleId, tripId, payload)).stop_id; if (!this.interruptionId && ["campsite", "rv_site", "wild_camp", "overnight"].includes(this.placeType)) await updateOvernight(this.hass, this.vehicleId, placeId, { place_kind: this.placeType, website_url: this.placeWebsite }); this.resetPlaceForm(); this.closeEditor(true); await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).placeSaveError ?? messages(this.hass).loadError); } finally { this.placeSaving = false; this.requestUpdate(); } }
  private async removePlace(place: Snapshot["stops"][number], tripId: string) { if (!this.hass || this.placeSaving) return; if (this.confirmingPlaceId !== place.id) { this.confirmingPlaceId = place.id; this.requestUpdate(); return; } this.placeSaving = true; try { await deleteStop(this.hass, this.vehicleId, place.id); this.confirmingPlaceId = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).placeDeleteError ?? messages(this.hass).loadError); } finally { this.placeSaving = false; this.requestUpdate(); } }
  private async saveRating(placeId: string, tripId: string) { if (!this.hass || this.ratingSaving) return; const values = [this.ratingOverall, this.ratingAccess, this.ratingSpace, this.ratingFacilities, this.ratingSurroundings]; if (!this.ratingOverall && !this.ratingText.trim()) { await this.removeRating(placeId, tripId); this.closeEditor(true); return; } if (values.slice(1).some((value) => value && (!/^\d$/.test(value) || Number(value) < 1 || Number(value) > 5))) return this.fail(messages(this.hass).ratingInvalid ?? messages(this.hass).dateInvalid); this.ratingSaving = true; try { await updateRating(this.hass, this.vehicleId, placeId, { overall: this.ratingOverall ? Number(this.ratingOverall) : null, large_rv_access: this.ratingAccess ? Number(this.ratingAccess) : undefined, space_maneuvering: this.ratingSpace ? Number(this.ratingSpace) : undefined, facilities: this.ratingFacilities ? Number(this.ratingFacilities) : undefined, surroundings: this.ratingSurroundings ? Number(this.ratingSurroundings) : undefined, review_text: this.ratingText }); this.ratingPlaceId = ""; this.closeEditor(true); await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).ratingSaveError ?? messages(this.hass).loadError); } finally { this.ratingSaving = false; this.requestUpdate(); } }
  private async removeRating(placeId: string, tripId: string) { if (!this.hass || this.ratingSaving) return; this.ratingSaving = true; try { await deleteRating(this.hass, this.vehicleId, placeId); this.ratingPlaceId = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).ratingSaveError ?? messages(this.hass).loadError); } finally { this.ratingSaving = false; this.requestUpdate(); } }
  private startRating(place: Snapshot["stops"][number]) { this.ratingPlaceId = place.id; this.ratingOverall = place.rating_overall ? String(place.rating_overall) : ""; this.ratingAccess = place.large_rv_access ? String(place.large_rv_access) : ""; this.ratingSpace = place.space_maneuvering ? String(place.space_maneuvering) : ""; this.ratingFacilities = place.facilities ? String(place.facilities) : ""; this.ratingSurroundings = place.surroundings ? String(place.surroundings) : ""; this.ratingText = place.review_text || ""; this.openEditor("rating-edit", this.activeTripId); }

  connectedCallback() { super.connectedCallback(); window.addEventListener(ACTIVE_TRIP_CHANGED_EVENT, this.onActiveTripChanged); void this.refresh(); }
  disconnectedCallback() { window.removeEventListener(ACTIVE_TRIP_CHANGED_EVENT, this.onActiveTripChanged); super.disconnectedCallback(); }
  protected onHassConnectionChanged() { void this.refresh(); }
  protected onConfigChanged() { void this.refresh(); }
  private async refresh(): Promise<boolean> {
    if (!this.hass || !this.vehicleId) return false;
    try {
      const contextTripId = this.embeddedTripId() || readActiveTrip(this.vehicleId);
      if (!this.activeTripId) this.activeTripId = contextTripId;
      const includeDrivePool = !this.config.journal_section;
      let snapshot = await list(this.hass, this.vehicleId, this.activeTripId || undefined, includeDrivePool);
      const selectedTrip = snapshot.trips.find((trip) => trip.id === this.activeTripId)
        ?? snapshot.trips.find((trip) => trip.status === "active")
        ?? snapshot.trips[0];
      if (selectedTrip && this.activeTripId !== selectedTrip.id) {
        this.activeTripId = selectedTrip.id;
        if (!this.embeddedTripId()) publishActiveTrip({ vehicleId: this.vehicleId, tripId: this.activeTripId, source: "manager" });
        snapshot = await list(this.hass, this.vehicleId, this.activeTripId, includeDrivePool);
      } else if (selectedTrip && !this.embeddedTripId()) {
        publishActiveTrip({ vehicleId: this.vehicleId, tripId: selectedTrip.id, source: "manager" });
      }
      this.snapshot = snapshot;
      try { const vehicles = await listVehicles(this.hass); this.vehicleName = vehicles.find((vehicle) => vehicle.vehicle_id === this.vehicleId)?.name || ""; } catch { this.vehicleName = ""; }
      this.loadError = ""; this.actionError = ""; this.requestUpdate(); return true;
    } catch { this.loadError = messages(this.hass).loadError; this.requestUpdate(); return false; }
  }
  private fail(message: string) { this.actionError = message; this.requestUpdate(); }
  private async refreshAfterWrite(notify?: () => void): Promise<boolean> {
    if (await this.refresh()) { notify?.(); return true; }
    this.actionError = messages(this.hass).savedRefreshError;
    this.requestUpdate();
    return false;
  }
  private async readGPX(event: Event) {
    const file = (event.currentTarget as HTMLInputElement).files?.[0];
    if (!file || !this.hass) return;
    this.gpxBusy = true; this.gpxError = ""; this.gpxPreview = undefined; this.gpxName = file.name;
    try { const bytes = new Uint8Array(await file.arrayBuffer()); let binary = ""; bytes.forEach((byte) => { binary += String.fromCharCode(byte); }); this.gpxContent = btoa(binary); this.gpxPreview = await analyzeGPX(this.hass, this.vehicleId, this.gpxContent); this.gpxSelected = new Set(this.gpxPreview.drives.map((drive) => drive.key)); this.gpxTripId = this.activeTripId; }
    catch { this.gpxError = messages(this.hass).gpxAnalyzeError; }
    finally { this.gpxBusy = false; this.requestUpdate(); }
  }
  private async confirmGPX() {
    if (!this.hass || !this.gpxPreview || this.gpxBusy || this.gpxPreview.conflicts.duplicate_file) return;
    this.gpxBusy = true; this.gpxError = "";
    try { const importedTripId = this.gpxTripId || undefined; await importGPX(this.hass, this.vehicleId, this.gpxContent, this.gpxPreview.file_hash, [...this.gpxSelected], importedTripId); this.gpxPreview = undefined; this.gpxContent = ""; this.gpxSelected.clear(); this.gpxTripId = ""; this.actionError = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId: importedTripId ?? "" })); }
    catch { this.gpxError = messages(this.hass).gpxImportError; }
    finally { this.gpxBusy = false; this.requestUpdate(); }
  }
  private setExpenseAmount(value: string) { this.amount = value; this.fuel = updateFuelInput(this.fuel, "amount", value, this.fuelManual); this.requestUpdate(); }
  private setEditingExpenseAmount(value: string) { this.editingAmount = value; this.requestUpdate(); }
  private setExpenseCategory(value: string) { if (!isExpenseCategory(value)) return this.fail(messages(this.hass).categoryInvalid); this.category = value; this.matchExpensePlace(); if (value !== "fuel") this.fuel = { amount: this.amount, liters: "", price: "" }; this.requestUpdate(); }
  private setEditingExpenseCategory(value: string) { if (!value.trim()) return this.fail(messages(this.hass).categoryInvalid); this.editingCategory = value; if (value !== "fuel") this.editingFuel = { amount: this.editingAmount, liters: "", price: "" }; this.requestUpdate(); }
  private setFuel(field: FuelField, value: string, editing: boolean) { if (editing) this.editingFuel = updateFuelInput(this.editingFuel, field, value, this.editingFuelManual); else { this.fuel = updateFuelInput(this.fuel, field, value, this.fuelManual); this.amount = this.fuel.amount; } this.markEditorDirty(); }
  private gpxPeriod(): { start: string; end: string } | undefined {
    const dates = (this.gpxPreview?.points ?? []).map((point) => point.recorded_at).sort();
    return dates.length ? { start: dates[0], end: dates[dates.length - 1] } : undefined;
  }
  private gpxSelectedDistanceKm(): number { return (this.gpxPreview?.drives ?? []).filter((drive) => this.gpxSelected.has(drive.key)).reduce((total, drive) => total + drive.distance_m, 0) / 1000; }
  private gpxTripPeriodWarning(trip: Snapshot["trips"][number] | undefined): boolean {
    const period = this.gpxPeriod();
    if (!period || !trip || (!trip.start_date && !trip.end_date)) return false;
    const start = period.start.slice(0, 10); const end = period.end.slice(0, 10);
    return Boolean((trip.start_date && start < trip.start_date) || (trip.end_date && end > trip.end_date));
  }

  private async addTrip() {
    if (!this.hass) return;

    if (this.tripStartDate && this.tripEndDate && this.tripEndDate < this.tripStartDate) return this.fail(messages(this.hass).dateInvalid);
    if (this.tripSaving) return;
    this.tripSaving = true; this.requestUpdate();
    try { const result = await createTrip(this.hass, this.vehicleId, this.tripTitle.trim() || this.defaultTitle(), this.tripStartDate, this.tripEndDate, this.destination, this.routeStart.trim(), this.routeEnd.trim()); const tripId = (result as { trip_id?: string }).trip_id; this.actionError = ""; this.tripTitle = ""; this.destination = ""; this.tripStartDate = ""; this.tripEndDate = ""; this.closeEditor(true); await this.refreshAfterWrite(() => { notifyTravelChanged({ vehicleId: this.vehicleId, tripId: tripId ?? this.activeTripId }); this.dispatchEvent(new CustomEvent("trip-created", { detail: { tripId }, bubbles: true, composed: true })); }); }
    catch { this.fail(messages(this.hass).tripCreateError); }
    finally { this.tripSaving = false; this.requestUpdate(); }
  }
  private startTripCreate() { this.routeStart = this.routeEnd = ""; this.tripTitle = ""; this.destination = ""; this.tripStartDate = ""; this.tripEndDate = ""; this.openEditor("trip-create", this.activeTripId); }
  openTripCreate() { this.startTripCreate(); }
  private startTripEdit(trip: Snapshot["trips"][number]) { this.routeStart = trip.route_start || ""; this.routeEnd = trip.route_end || ""; this.editingTripId = trip.id; this.editingTripTitle = trip.title; this.editingDestination = trip.destination || ""; this.editingStartDate = trip.start_date || ""; this.editingEndDate = trip.end_date || ""; this.openEditor("trip-edit", trip.id); }
  private cancelTripEdit() { this.editingTripId = ""; this.closeEditor(); }
  private async saveTrip(trip: Snapshot["trips"][number]) {
    if (!this.hass || this.tripSaving || !this.editingTripTitle.trim()) return this.fail(messages(this.hass).tripEditError);
    if (this.editingStartDate && this.editingEndDate && this.editingEndDate < this.editingStartDate) return this.fail(messages(this.hass).dateInvalid);
    this.tripSaving = true; this.requestUpdate();
    try { await updateTrip(this.hass, this.vehicleId, trip.id, { route_start: this.routeStart.trim(), route_end: this.routeEnd.trim(), title: this.editingTripTitle, destination: this.editingDestination, start_date: this.editingStartDate, end_date: this.editingEndDate }); this.actionError = ""; this.editingTripId = ""; this.closeEditor(true); await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId: trip.id })); }
    catch { this.fail(messages(this.hass).tripEditError); }
    finally { this.tripSaving = false; this.requestUpdate(); }
  }
  private removeTrip(id: string) {
    const trip = this.snapshot?.trips.find((item) => item.id === id);
    if (!trip) return;
    this.deletingTrip = trip;
    this.requestUpdate();
  }
  private cancelTripDelete() { this.deletingTrip = undefined; this.requestUpdate(); }
  private async confirmTripDelete() {
    if (!this.hass || !this.deletingTrip) return;
    const id = this.deletingTrip.id;
    try {
      await deleteTrip(this.hass, this.vehicleId, id);
      this.deletingTrip = undefined;
      if (this.selected === id) this.selected = "";
      if (this.activeTripId === id) this.activeTripId = "";
      await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId: id }));
    } catch { this.fail(messages(this.hass).tripDeleteError); }
  }
  private async changeStatus(id: string, status: "active" | "paused" | "completed") { if (!this.hass) return; try { await transition(this.hass, this.vehicleId, id, status); this.actionError = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId: id })); } catch { this.fail(messages(this.hass).statusError); } }
  private async setJournalComplete(trip: Snapshot["trips"][number]) {
    if (!this.hass || this.tripSaving || trip.status !== "completed") return;
    this.tripSaving = true;
    this.requestUpdate();
    try {
      await updateTrip(this.hass, this.vehicleId, trip.id, { journal_complete: !trip.journal_completed_at });
      this.actionError = "";
      await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId: trip.id }));
    } catch { this.fail(messages(this.hass).statusError); }
    finally { this.tripSaving = false; this.requestUpdate(); }
  }
  private switchTrip() { this.dispatchEvent(new CustomEvent("trip-switch", { bubbles: true, composed: true })); }
  private renderTripActions(lang: ReturnType<typeof messages>, trip: Snapshot["trips"][number]) {
    return html`<section class="trip-actions" aria-label=${lang.tripActions ?? "Reiseaktionen"}><div class="trip-actions-grid">
      ${trip.status === "planned" ? html`<button type="button" class="trip-action trip-action-primary" data-trip-action="start" @click=${() => this.changeStatus(trip.id, "active")}>${lang.start}</button>` : ""}
      ${trip.status === "active" ? html`<button type="button" class="trip-action trip-action-secondary" data-trip-action="pause" @click=${() => this.changeStatus(trip.id, "paused")}>${lang.pause}</button><button type="button" class="trip-action trip-action-secondary" data-trip-action="complete" @click=${() => this.changeStatus(trip.id, "completed")}>${lang.complete}</button>` : ""}
      ${trip.status === "paused" ? html`<button type="button" class="trip-action trip-action-primary" data-trip-action="resume" @click=${() => this.changeStatus(trip.id, "active")}>${lang.resume}</button><button type="button" class="trip-action trip-action-secondary" data-trip-action="complete" @click=${() => this.changeStatus(trip.id, "completed")}>${lang.complete}</button>` : ""}
      ${trip.status === "completed" ? html`<button type="button" class="trip-action trip-action-primary" data-trip-action="journal" ?disabled=${this.tripSaving} @click=${() => this.setJournalComplete(trip)}>${trip.journal_completed_at ? (this.de ? "Einträge wieder öffnen" : "Reopen entries") : (this.de ? "Einträge vollständig" : "Mark entries complete")}</button>
      <button type="button" class="trip-action trip-action-secondary" data-trip-action="reactivate" @click=${() => this.changeStatus(trip.id, "active")}>${lang.tripReactivate ?? lang.resume}</button>` : ""}
      <button type="button" class="trip-action trip-action-secondary" data-trip-action="edit" @click=${() => this.startTripEdit(trip)}>${lang.edit}</button>
      <button type="button" class="trip-action trip-action-secondary" data-trip-action="switch" @click=${() => this.switchTrip()}>${lang.journalClose ?? "Reise wechseln"}</button>
    </div><div class="trip-delete-action"><button type="button" class="trip-action danger" data-trip-action="delete" @click=${() => this.removeTrip(trip.id)}>${lang.remove}</button></div></section>${this.renderTripDeleteDialog(lang)}`;
  }
  private renderTripDeleteDialog(lang: ReturnType<typeof messages>) {
    if (!this.deletingTrip) return "";
    return html`<dialog class="trip-delete-dialog" aria-labelledby="trip-delete-title" @cancel=${(event: Event) => { event.preventDefault(); this.cancelTripDelete(); }}><form method="dialog" @submit=${(event: SubmitEvent) => { event.preventDefault(); void this.confirmTripDelete(); }}><h3 id="trip-delete-title">${lang.tripDeleteTitle ?? "Reise löschen?"}</h3><p>${lang.tripDeleteConfirm ?? "Die Reise wird gelöscht."}</p><ul><li>${lang.tripDeleteDrives ?? "Zugeordnete Fahrten bleiben erhalten."}</li><li>${lang.tripDeleteLinkedData ?? "Kosten und Orte bleiben erhalten, verlieren aber ihre Reisezuordnung."}</li></ul><div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.cancelTripDelete()}>${lang.cancel}</button><button type="submit" class="danger">${lang.remove}</button></div></form></dialog>`;
  }
  private async assignDrive(tripId: string, driveId: string) { if (!this.hass) return; try { await linkDrives(this.hass, this.vehicleId, tripId, [driveId]); this.actionError = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).driveAssignError); } }
  private async unassignDrive(tripId: string, driveId: string) { if (!this.hass) return; try { await unlinkDrive(this.hass, this.vehicleId, tripId, driveId); this.actionError = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); } catch { this.fail(messages(this.hass).driveAssignError); } }
  private toggleTripDetails(tripId: string) { this.selected = this.selected === tripId ? "" : tripId; if (this.selected) { this.activeTripId = tripId; publishActiveTrip({ vehicleId: this.vehicleId, tripId, source: "manager" }); void this.refresh(); } else this.requestUpdate(); }

  private async addManualDrive(tripId: string) {
    if (!this.hass || this.manualSaving) return;
    const distance = Number(this.manualDistanceKm.replace(",", ".")); const duration = this.manualDurationMinutes ? Number(this.manualDurationMinutes) : undefined;
    if (!this.manualOccurredAt || !this.manualStartLocation.trim() || !this.manualEndLocation.trim() || !Number.isFinite(distance) || distance < 0 || (duration !== undefined && (!Number.isInteger(duration) || duration < 0))) return this.fail(messages(this.hass).dateInvalid);
    this.manualSaving = true;
    try { await createManualDrive(this.hass, this.vehicleId, { trip_id: tripId, occurred_at: new Date(this.manualOccurredAt).toISOString(), start_location: this.manualStartLocation, end_location: this.manualEndLocation, distance_km: distance, ...(duration === undefined ? {} : { duration_minutes: duration }) }); this.actionError = ""; this.manualStartLocation = ""; this.manualEndLocation = ""; this.manualDistanceKm = ""; this.manualDurationMinutes = ""; this.closeEditor(true); await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); }
    catch { this.fail(messages(this.hass).driveCreateError); }
    finally { this.manualSaving = false; this.requestUpdate(); }
  }
  private localDateTime(value: string) { const date = new Date(value); const pad = (part: number) => String(part).padStart(2, "0"); return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`; }
  private startManualDriveCreate(tripId: string) { this.manualOccurredAt = this.nowLocalDateTime(); this.manualStartLocation = ""; this.manualEndLocation = ""; this.manualDistanceKm = ""; this.manualDurationMinutes = ""; this.openEditor("drive-create", tripId); }
  private startManualDriveEdit(drive: Drive) { this.editingDriveId = drive.id; this.editingDriveOccurredAt = this.localDateTime(drive.started_at); this.editingDriveStartLocation = drive.start_label || ""; this.editingDriveEndLocation = drive.end_label || ""; this.editingDriveDistanceKm = (drive.distance_m / 1000).toFixed(1); this.editingDriveDurationMinutes = drive.duration_seconds ? String(Math.round(drive.duration_seconds / 60)) : ""; this.openEditor("drive-edit", drive.trip_id || this.activeTripId); }
  private cancelManualDriveEdit() { this.editingDriveId = ""; this.closeEditor(); }
  private async saveManualDrive(drive: Drive, tripId: string) {
    if (!this.hass || this.driveSavingId) return;
    const distance = Number(this.editingDriveDistanceKm.replace(",", ".")); const duration = this.editingDriveDurationMinutes ? Number(this.editingDriveDurationMinutes) : undefined;
    if (!this.editingDriveOccurredAt || !this.editingDriveStartLocation.trim() || !this.editingDriveEndLocation.trim() || !Number.isFinite(distance) || distance < 0 || (duration !== undefined && (!Number.isInteger(duration) || duration < 0))) return this.fail(messages(this.hass).dateInvalid);
    this.driveSavingId = drive.id;
    try { await updateManualDrive(this.hass, this.vehicleId, drive.id, { occurred_at: new Date(this.editingDriveOccurredAt).toISOString(), start_location: this.editingDriveStartLocation, end_location: this.editingDriveEndLocation, distance_km: distance, ...(duration === undefined ? {} : { duration_minutes: duration }) }); this.actionError = ""; this.editingDriveId = ""; this.closeEditor(true); await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); }
    catch { this.fail(messages(this.hass).driveEditError); }
    finally { this.driveSavingId = ""; this.requestUpdate(); }
  }
  private async removeManualDrive(tripId: string, driveId: string) {
    const drive = (this.snapshot?.drives ?? []).find((item) => item.id === driveId) ?? (this.snapshot?.available_drives ?? []).find((item) => item.id === driveId);
    if (drive) this.openDriveDeleteDialog(drive, tripId);
  }
  private openDriveDeleteDialog(drive: Drive, tripId: string) { this.deletingDrive = drive; this.deletingDriveTripId = tripId; this.requestUpdate(); }
  private closeDriveDeleteDialog() { this.deletingDrive = undefined; this.deletingDriveTripId = ""; this.requestUpdate(); }
  private async confirmDriveDelete() {
    if (!this.hass || !this.deletingDrive || this.driveSavingId) return;
    const drive = this.deletingDrive; const tripId = this.deletingDriveTripId;
    this.driveSavingId = drive.id;
    try { await deleteDrive(this.hass, this.vehicleId, drive.id); this.closeDriveDeleteDialog(); this.actionError = ""; await this.refreshAfterWrite(() => notifyTravelChanged({ vehicleId: this.vehicleId, tripId })); }
    catch { this.fail(messages(this.hass).driveDeleteError ?? messages(this.hass).loadError); }
    finally { this.driveSavingId = ""; this.requestUpdate(); }
  }
  private async addExpense(tripId: string) {
    if (!this.hass || this.expenseSavingId) return; const lang = messages(this.hass); const payload = this.category === "fuel" ? fuelPayload(this.fuel) : { amount_minor: parseAmountMinor(this.amount) }; if (payload.amount_minor === undefined) return this.fail(lang.amountInvalid);
    const actualDate = this.expenseDate || this.todayLocalDate();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(actualDate)) return this.fail(lang.dateInvalid);
    this.expenseSavingId = "__create__";
    try { await createExpense(this.hass, this.vehicleId, tripId, { place_id: this.expensePlace || undefined, occurred_on: actualDate, ...(this.expenseTimeEnabled && this.expenseTime ? { occurred_time: this.expenseTime } : {}), category: this.category, services: this.category === "water_waste" ? this.expenseServices : [], currency: "EUR", note: this.expenseNote.trim() || undefined, ...payload }); this.actionError = ""; this.amount = ""; this.expenseNote = ""; this.closeEditor(true); await this.refreshAfterWrite(() => notifyExpensesChanged({ vehicleId: this.vehicleId, tripId })); }
    catch { this.fail(lang.expenseCreateError); }
    finally { this.expenseSavingId = ""; this.requestUpdate(); }
  }
  private startExpenseCreate(tripId: string, place?: Snapshot["stops"][number]) { this.fixedPlace = Boolean(place); this.expensePlace = place?.id || ""; this.amount = ""; this.expenseNote = ""; this.expenseServices = []; this.fuel = { amount: "", liters: "", price: "" }; this.fuelManual = new Set(); this.category = EXPENSE_CATEGORIES[0]; this.expenseDate = this.todayLocalDate(); this.expenseTime = ""; this.expenseTimeEnabled = false;
    if (place) {
      this.expenseDate = this.placeLocalDateTime(place.arrived_at || place.occurred_at).slice(0, 10);
      const kind = place.place_kind || place.place_type || place.stop_type;
      this.category = kind === "fuel_stop" ? "fuel" : ["overnight", "campsite", "rv_site", "wild_camp"].includes(kind)
        ? "camping" : kind === "destination" ? "activities" : "other";
    }
    this.matchExpensePlace();
    this.openEditor("expense-create", tripId); }
  private startExpenseEdit(expense: Expense) { this.expensePlace = expense.place_id || expense.stay_id || ""; this.editingExpenseId = expense.id; this.editingAmount = (expense.amount_minor / 100).toFixed(2); this.editingCategory = normalizeExpenseCategory(expense.category); this.editingExpenseServices = [...(expense.services ?? [])]; this.editingExpenseNote = expense.note ?? ""; this.editingFuel = { amount: this.editingAmount, liters: expense.fuel_liters == null ? "" : String(expense.fuel_liters), price: expense.fuel_price_per_liter == null ? "" : String(expense.fuel_price_per_liter) }; this.editingFuelManual = new Set(["amount", ...(expense.fuel_liters == null ? [] : ["liters" as FuelField]), ...(expense.fuel_price_per_liter == null ? [] : ["price" as FuelField])]); this.editingExpenseDate = expense.occurred_on ?? ""; this.editingExpenseTime = expense.occurred_time ?? ""; this.editingExpenseTimeEnabled = Boolean(expense.occurred_time); this.openEditor("expense-edit", expense.trip_id ?? this.activeTripId); }
  private cancelExpenseEdit() { this.editingExpenseId = ""; this.editingAmount = ""; this.editingCategory = "other"; this.editingExpenseServices = []; this.editingExpenseNote = ""; this.editingExpenseDate = ""; this.editingExpenseTime = ""; this.editingExpenseTimeEnabled = false; this.closeEditor(); }
  private async saveExpense(expense: Expense) {
    if (!this.hass || this.expenseSavingId) return; const lang = messages(this.hass); const payload = this.editingCategory === "fuel" ? fuelPayload(this.editingFuel) : { amount_minor: parseAmountMinor(this.editingAmount) }; if (payload.amount_minor === undefined) return this.fail(lang.amountInvalid); if (!this.editingCategory.trim()) return this.fail(lang.categoryInvalid);
    if (this.editingExpenseDate && !/^\d{4}-\d{2}-\d{2}$/.test(this.editingExpenseDate)) return this.fail(lang.dateInvalid);
    this.expenseSavingId = expense.id;
    try { await updateExpense(this.hass, this.vehicleId, expense.id, { place_id: this.expensePlace || null, category: this.editingCategory, services: this.editingCategory === "water_waste" ? this.editingExpenseServices : [], note: this.editingExpenseNote.trim() || null, ...(this.editingExpenseDate ? { occurred_on: this.editingExpenseDate } : {}), occurred_time: this.editingExpenseTimeEnabled && this.editingExpenseTime ? this.editingExpenseTime : null, ...payload }); this.actionError = ""; this.editingExpenseId = ""; this.closeEditor(true); await this.refreshAfterWrite(() => notifyExpensesChanged({ vehicleId: this.vehicleId, tripId: expense.trip_id ?? this.activeTripId })); }
    catch { this.fail(lang.expenseEditError); }
    finally { this.expenseSavingId = ""; this.requestUpdate(); }
  }
  private async removeExpense(id: string) {
    if (!this.hass || this.expenseSavingId) return; if (this.confirmingExpenseId !== id) { this.confirmingExpenseId = id; this.requestUpdate(); return; }
    this.expenseSavingId = id;
    try { await deleteExpense(this.hass, this.vehicleId, id); this.confirmingExpenseId = ""; this.actionError = ""; await this.refreshAfterWrite(() => notifyExpensesChanged({ vehicleId: this.vehicleId, tripId: this.activeTripId })); }
    catch { this.fail(messages(this.hass).expenseDeleteError); }
    finally { this.expenseSavingId = ""; this.requestUpdate(); }
  }
  private categoryOptions(current?: string) { const categories = [...EXPENSE_CATEGORIES] as string[]; if (current && !categories.includes(current)) categories.unshift(current); return categories; }

  private async downloadPdf(trip: Snapshot["trips"][number]) {
    if (!this.hass || this.pdfBusyTripId) return;
    this.pdfBusyTripId = trip.id; this.actionError = ""; this.requestUpdate();
    try {
      const report = await exportPdf(this.hass, this.vehicleId, trip.id);
      const binary = atob(report.pdf_base64);
      const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: report.content_type }));
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = report.filename; anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { this.fail(messages(this.hass).pdfExportError); }
    finally { this.pdfBusyTripId = ""; this.requestUpdate(); }
  }

  private renderExpense(expense: Expense, lang: ReturnType<typeof messages>) {
    const date = expense.occurred_on ? `${formatDate(expense.occurred_on, this.hass)}${expense.occurred_time ? ` ${expense.occurred_time}` : ""}` : (lang.expenseDateUnknown ?? "Ausgabendatum unbekannt");
    return html`<div class="expense-row"><div class="expense-info"><span class="expense-date">${date}</span>${(this.snapshot?.stops ?? []).filter(p => p.id === (expense.place_id || expense.stay_id)).map(p => html`<span class="muted">${this.placeLabel(p)}</span>`)}<strong>${categoryLabel(expense.category, this.hass)}</strong><span class="expense-amount">${formatMoneyMinor(expense.amount_minor, expense.currency, this.hass)}</span>${expense.tank_event_id ? html`<span class="linked-label">Mit Tankbuch verknüpft</span>` : ""}${expense.category === "water_waste" && expense.services?.length ? html`<span class="expense-services">${expense.services.map((service) => serviceLabel(service, this.hass)).join(" · ")}</span>` : ""}${expense.category === "fuel" && (expense.fuel_liters != null || expense.fuel_price_per_liter != null) ? html`<span class="fuel-details">${expense.fuel_liters == null ? "" : `${expense.fuel_liters.toFixed(3)} l`}${expense.fuel_liters != null && expense.fuel_price_per_liter != null ? " · " : ""}${expense.fuel_price_per_liter == null ? "" : `${expense.fuel_price_per_liter.toFixed(3)} €/l`}</span>` : ""}${expense.note ? html`<span class="expense-note">${expense.note}</span>` : ""}</div><span class="actions expense-actions"><button type="button" class="link" @click=${() => this.startExpenseEdit(expense)} ?disabled=${Boolean(this.expenseSavingId)}>${lang.edit}</button><button type="button" class="link" @click=${() => this.removeExpense(expense.id)}>${this.confirmingExpenseId === expense.id ? lang.confirmDelete : lang.remove}</button></span></div>`;
  }
  private renderDrive(drive: Drive, tripId: string, lang: ReturnType<typeof messages>) {
    const source = drive.source === "manual" ? lang.sourceManual : drive.source === "gpx" ? (lang.sourceGpx ?? lang.sourceGps) : lang.sourceGps;
    const locations = `${lang.driveStart}: ${formatDateTime(drive.started_at, this.hass)} · ${lang.driveEnd}: ${drive.ended_at ? formatDateTime(drive.ended_at, this.hass) : "–"}`;
    const assignment = drive.trip_id === tripId ? html`<button type="button" class="link" @click=${() => this.unassignDrive(tripId, drive.id)}>${lang.unassign}</button>` : html`<button type="button" class="link" @click=${() => this.assignDrive(tripId, drive.id)}>${lang.assign}</button>`;
    const driveActions = html`${drive.source === "manual" ? html`<button type="button" class="link" @click=${() => this.startManualDriveEdit(drive)} ?disabled=${Boolean(this.driveSavingId)}>${lang.edit}</button>` : ""}<button type="button" class="link danger-link" @click=${() => this.openDriveDeleteDialog(drive, tripId)} ?disabled=${Boolean(this.driveSavingId)}>${lang.driveDelete ?? lang.remove}</button>`;
    return html`<div class="drive-row"><div><strong>${source}</strong> · ${locations}${drive.start_label || drive.end_label ? html`<br><span class="muted">${drive.start_label || "–"} → ${drive.end_label || "–"}</span>` : ""}<br><span class="muted">${(drive.distance_m / 1000).toFixed(1)} km · ${drive.duration_seconds ? formatDuration(drive.duration_seconds, this.hass) : "–"} · ${drive.assignment_status === "assigned" ? lang.assignedDrives : lang.freeDrives}</span></div><span class="actions">${driveActions}${assignment}</span></div>`;
  }
  private renderDriveDeleteDialog(lang: ReturnType<typeof messages>) {
    const drive = this.deletingDrive;
    const german = (this.hass?.locale?.language ?? "").toLowerCase().startsWith("de");
    const text = german ? { title: "Fahrt löschen?", question: "Möchtest du diese Fahrt wirklich löschen?", date: "Datum", distance: "Entfernung", effects: "Die Fahrt wird entfernt. GPS-Rohpunkte, Kosten, Aufenthalte und Reisen bleiben erhalten; dieselbe Fahrt wird nicht automatisch neu erzeugt.", confirm: "Fahrt löschen" } : { title: "Delete drive?", question: "Do you really want to delete this drive?", date: "Date", distance: "Distance", effects: "The drive is removed. Raw GPS points, costs, stays, and trips remain; the same drive will not be recreated automatically.", confirm: "Delete drive" };
    return html`<dialog class="drive-delete-dialog" @cancel=${(event: Event) => { event.preventDefault(); this.closeDriveDeleteDialog(); }}><form method="dialog" @submit=${(event: SubmitEvent) => { event.preventDefault(); void this.confirmDriveDelete(); }}><h3>${text.title}</h3>${drive ? html`<p>${text.question}</p><dl><dt>${text.date}</dt><dd>${formatDateTime(drive.started_at, this.hass)}</dd><dt>${lang.driveStart ?? "Start"}</dt><dd>${formatDateTime(drive.started_at, this.hass)}</dd><dt>${lang.driveEnd ?? "Ende"}</dt><dd>${drive.ended_at ? formatDateTime(drive.ended_at, this.hass) : "–"}</dd><dt>${text.distance}</dt><dd>${(drive.distance_m / 1000).toFixed(1)} km</dd></dl><p class="muted">${text.effects}</p>` : ""}<div class="dialog-actions"><button type="button" class="secondary" @click=${() => this.closeDriveDeleteDialog()}>${lang.cancel}</button><button type="submit" class="danger" ?disabled=${Boolean(this.driveSavingId)}>${this.driveSavingId ? lang.saving : text.confirm}</button></div></form></dialog>`;
  }
  private renderInterruptions(lang: ReturnType<typeof messages>, tripId: string) {
    const interruptions = (this.snapshot?.interruptions ?? []).filter((item) => item.status === "unassigned");
    return html`<section class="place-section"><details open><summary><strong>${lang.unassignedInterruptions ?? "Nicht zugeordnete Fahrtunterbrechungen"}</strong><span>${interruptions.length}</span></summary>${interruptions.length ? interruptions.map((item) => html`<article class="interruption-row"><div class="interruption-copy"><strong>${formatDateTime(item.started_at, this.hass)} → ${formatDateTime(item.ended_at, this.hass)}</strong><span class="muted">${formatDuration(item.duration_seconds, this.hass)} · ${lang.interruptionUnconfirmed ?? "Nicht als Aufenthalt nachgewiesen"}</span>${item.existing_places?.length ? html`<span class="candidate-label">Vorhandener Aufenthalt: ${item.existing_places.map((place) => place.name).join(", ")}</span>` : ""}</div><div class="actions compact-actions">${item.existing_places?.map((place) => html`<button type="button" class="link" @click=${() => void this.assignExistingInterruption(item, place.id)} ?disabled=${this.placeSaving}>${lang.assign ?? "Zuordnen"}: ${place.name}</button>`)}<button type="button" @click=${() => this.startInterruption(item)}>${lang.recordInterruption ?? "Neuen Aufenthalt erfassen"}</button></div></article>`) : html`<p class="muted">${lang.noPlaces ?? "Keine Unterbrechungen zwischen Fahrten."}</p>`}</details></section>`;
  }
  private renderGpx(lang: ReturnType<typeof messages>, trips: Snapshot["trips"], gpx: GPXPreview | undefined) {
    const embedded = Boolean(this.embeddedTripId());
    const selectedTrip = trips.find((trip) => trip.id === this.gpxTripId);
    const period = this.gpxPeriod();
    const periodWarning = this.gpxTripPeriodWarning(selectedTrip);
    return html`<section class="gpx-import gpx-explicit"><h3>${lang.gpxImport}</h3><p class="muted"><strong>${embedded ? (lang.gpxTargetTrip ?? "Reise") : lang.gpxVehicle}:</strong> ${embedded ? (selectedTrip?.title || "") : (this.vehicleName || lang.editorVehicle)}</p>${embedded ? "" : html`<label>${lang.gpxTargetTrip}<select aria-label=${lang.gpxTargetTrip} .value=${this.gpxTripId} @change=${(event: Event) => { this.gpxTripId = (event.currentTarget as HTMLSelectElement).value; this.requestUpdate(); }}><option value="">${lang.gpxNoTrip}</option>${trips.map((trip) => html`<option value=${trip.id}>${trip.title} · ${statusLabel(trip.status, this.hass)} · ${formatTripPeriod(trip, this.hass) || lang.period}</option>`)}</select></label>`}<input type="file" accept=".gpx,application/gpx+xml,application/xml" @change=${(event: Event) => this.readGPX(event)} ?disabled=${this.gpxBusy}><p class="muted">${this.gpxName || lang.gpxPrivacy}</p>${this.gpxError ? html`<p class="error" role="alert">${this.gpxError}</p>` : ""}${gpx ? html`<div class="gpx-preview"><strong>${gpx.drives.length} ${lang.gpxSections}, ${gpx.points.length} ${lang.gpxPoints}</strong>${period ? html`<p class="muted">${lang.gpxPeriod}: ${formatDateTime(period.start, this.hass)} – ${formatDateTime(period.end, this.hass)}</p>` : ""}${periodWarning ? html`<p class="warning" role="alert">${lang.gpxPeriodWarning}</p>` : ""}<h3>${lang.gpxSummary}</h3><p class="muted">${gpx.points.length} ${lang.gpxPoints}, ${this.gpxSelected.size} ${lang.gpxSelectedDrives}, ${this.gpxSelectedDistanceKm().toFixed(1)} ${lang.gpxDistance}, ${selectedTrip?.title || lang.gpxNoTrip}</p><div class="gpx-drive-list">${gpx.drives.map((drive) => html`<label><input type="checkbox" .checked=${this.gpxSelected.has(drive.key)} @change=${(event: Event) => { const checked = (event.currentTarget as HTMLInputElement).checked; checked ? this.gpxSelected.add(drive.key) : this.gpxSelected.delete(drive.key); this.requestUpdate(); }}> ${formatDateTime(drive.started_at, this.hass)} – ${formatDateTime(drive.ended_at, this.hass)} · ${(drive.distance_m / 1000).toFixed(1)} km · ${formatDuration(drive.duration_seconds, this.hass)}</label>`)}</div>${gpx.warnings.length ? html`<p class="muted">${lang.gpxWarnings}: ${gpx.warnings.map((warning) => warning === "gpx_gap_possible_drive_boundary" ? lang.gpxGapBoundary : warning).join(", ")}</p>` : ""}${gpx.conflicts.duplicate_file ? html`<p class="error" role="alert">${lang.gpxDuplicate}</p>` : html`<button type="button" @click=${() => this.confirmGPX()} ?disabled=${this.gpxBusy || this.gpxSelected.size === 0}>${this.gpxBusy ? lang.saving : lang.gpxConfirm}</button>`}</div>` : ""}</section>`;
  }
  private renderPdfExport(lang: ReturnType<typeof messages>, trips: Snapshot["trips"]) {
    if (!trips.length) return "";
    const tripId = trips.some((trip) => trip.id === this.activeTripId) ? this.activeTripId : trips[0].id;
    const trip = trips.find((item) => item.id === tripId) ?? trips[0];
    return html`<section class="pdf-export"><h3>${lang.pdfExportTitle}</h3><p class="muted">${trip.title} · ${formatTripPeriod(trip, this.hass)}</p><div class="pdf-export-row"><button type="button" @click=${() => void this.downloadPdf(trip)} ?disabled=${Boolean(this.pdfBusyTripId)}>${this.pdfBusyTripId ? lang.pdfExporting : lang.pdfExport}</button></div></section>`;
  }
  private renderSuggestions(lang: ReturnType<typeof messages>, tripId: string) {
    const suggestions = this.snapshot?.stop_suggestions ?? [];
    const error = this.actionError || this.loadError;
    const suggestionTiming = (suggestion: StopSuggestion) => suggestion.departed_at
      ? `${formatDateTime(suggestion.arrived_at, this.hass)} – ${formatDateTime(suggestion.departed_at, this.hass)}`
      : `${lang.staySince ?? "Seit"} ${formatTime(suggestion.arrived_at, this.hass)} · ${lang.stayOngoing ?? "Aufenthalt läuft"}`;
    return html`<section class="place-section"><h3>${lang.gpsSuggestions ?? "GPS-Stoppvorschläge"}</h3><button type="button" ?disabled=${this.suggestionsBusy} aria-busy=${this.suggestionsBusy ? "true" : "false"} @click=${() => void this.refreshSuggestions(tripId)}>${this.suggestionsBusy ? "Vorschläge werden aktualisiert …" : (lang.generateSuggestions ?? "Vorschläge aktualisieren")}</button>${this.suggestionStatus ? html`<p class="muted" role="status">${this.suggestionStatus}</p>` : ""}${error ? html`<p class="error" role="alert">${error}</p>` : ""}${suggestions.length ? html`<ul>${suggestions.map((suggestion) => html`<li>${suggestionTiming(suggestion)}${this.suggestionEditingId === suggestion.id ? html`<div class="form-grid"><input aria-label=${lang.placeName ?? "Name"} .value=${this.suggestionName} @input=${(event: InputEvent) => this.suggestionName = (event.currentTarget as HTMLInputElement).value}><select aria-label=${lang.placeCategory ?? "Kategorie"} .value=${this.suggestionType} @change=${(event: Event) => this.suggestionType = (event.currentTarget as HTMLSelectElement).value}>${this.placeOptions(this.suggestionType)}</select></div>` : ""} <button type="button" @click=${() => void this.acceptSuggestion(suggestion, tripId)}>${this.suggestionEditingId === suggestion.id ? (lang.save ?? "Speichern") : (lang.accept ?? "Übernehmen")}</button><button type="button" class="secondary" @click=${() => void this.dismissSuggestion(suggestion, tripId)}>${lang.dismiss ?? "Verwerfen"}</button></li>`)}</ul>` : html`<p class="muted">${lang.noSuggestions ?? "Keine offenen Vorschläge."}</p>`}</section>`;
  }
  private starPicker(label: string, value: string, setValue: (value: string) => void) {
    return html`<fieldset class="star-picker"><legend>${label}</legend><div role="radiogroup" aria-label=${label}>${[1, 2, 3, 4, 5].map((star) => html`<button type="button" class="star-button" role="radio" aria-label=${`${star}/5`} aria-checked=${value === String(star)} ?data-selected=${value === String(star)} @click=${() => { setValue(String(star)); this.requestUpdate(); }} @keydown=${(event: KeyboardEvent) => { if (event.key === "ArrowRight" || event.key === "ArrowUp") { event.preventDefault(); setValue(String(Math.min(5, star + 1))); this.requestUpdate(); } if (event.key === "ArrowLeft" || event.key === "ArrowDown") { event.preventDefault(); setValue(String(Math.max(1, star - 1))); this.requestUpdate(); } }}>${value && Number(value) >= star ? "★" : "☆"}</button>`)}</div></fieldset>`;
  }
  private scorePicker() {
    const score = Number(this.ratingOverall);
    return html`<fieldset class="score" style="min-width:0;grid-column:1/-1" aria-label=${messages(this.hass).ratingOverall}><legend>${this.de ? "Bewertung" : "Rating"} · ${score ? score.toLocaleString(this.de ? "de" : "en") + " / 5" : "—"}</legend>
      <div style="display:flex;max-width:290px">${[1,2,3,4,5].map(n => html`<span style="display:flex;position:relative;flex:1">
        <span aria-hidden="true" style="position:absolute;inset:0;text-align:center;line-height:44px;font-size:34px;color:var(--secondary-text-color)">☆</span>
        <span aria-hidden="true" style="position:absolute;inset:0;text-align:center;line-height:44px;font-size:34px;color:var(--accent-color,#e99c18);clip-path:inset(0 ${score >= n ? 0 : score === n - 0.5 ? 50 : 100}% 0 0)">★</span>
        ${[n-0.5,n].map(value => html`<button type="button" aria-label=${value + "/5"} aria-pressed=${score === value}
          style="position:relative;flex:1;min-width:0;height:44px;background:transparent;padding:0;border:none"
          @click=${() => { this.ratingOverall = score === value ? "" : String(value); this.markEditorDirty(); this.requestUpdate(); }}></button>`)}
      </span>`)}</div>
      <small>${this.de ? "Linke Hälfte für einen halben Stern. Erneut antippen zum Löschen." : "Left half for half a star. Tap again to clear."}</small>
    </fieldset>`;
  }
  private renderPlaces(lang: ReturnType<typeof messages>, tripId: string) {
    const places = this.snapshot?.stops ?? [];
    const overnightKinds = new Set(["campsite", "rv_site", "wild_camp", "overnight"]);
    const overnights = places.filter((place) => overnightKinds.has(place.place_kind || place.place_type || place.stop_type));
    const stops = places.filter((place) => !overnightKinds.has(place.place_kind || place.place_type || place.stop_type));
    const card = (place: Snapshot["stops"][number]) => { const labels = driveMessages(this.hass); const estimate = place.departure_estimated ? " · " + labels.departure + " (" + labels.estimated + ")" : ""; const timing = place.departed_at == null ? `${lang.staySince ?? "Seit"} ${formatTime(place.arrived_at || place.occurred_at, this.hass)} · ${lang.stayOngoing ?? "Aufenthalt läuft"}` : `${formatDateTime(place.arrived_at || place.occurred_at, this.hass)}${place.duration_seconds ? ` · ${formatDuration(place.duration_seconds, this.hass)}` : ""}`; return html`<article class="place-row"><div><strong>${place.name}</strong>
      <select aria-label=${(lang.placeCategory ?? "Art") + " · " + place.name} ?disabled=${this.placeSaving}
        .value=${live(place.place_kind || place.place_type || place.stop_type)}
        @change=${(e: Event) => void this.setKind(place, (e.target as HTMLSelectElement).value, tripId)}>
        ${this.placeOptions(place.place_kind || place.place_type || place.stop_type)}
      </select>
      <span class="muted">${timing}${estimate}</span>${place.address ? html`<span class="muted">${place.address}</span>` : ""}${place.local_info ? html`<details><summary>${this.de ? "Ortsinfos" : "Place details"}</summary>${place.local_info} · © OpenStreetMap contributors</details>` : ""}${place.description ? html`<span>${place.description}</span>` : ""}${place.website_url ? html`<a href=${place.website_url} target="_blank" rel="noopener noreferrer">${lang.placeWebsiteOpen ?? "Webseite öffnen"}</a>` : ""}</div><div class="actions compact-actions"><button type="button" class="link" @click=${() => this.startExpenseCreate(tripId, place)}>+ ${lang.costs}</button><button type="button" class="link" @click=${() => this.editPlace(place)}>${lang.edit}</button><button type="button" class="link" @click=${() => void this.removePlace(place, tripId)}>${this.confirmingPlaceId === place.id ? lang.confirmDelete : lang.remove}</button><button type="button" class="link" @click=${() => this.startRating(place)}>${place.rating_overall || place.review_text ? (lang.ratingEdit ?? "Bewertung") : (lang.ratingAdd ?? "Bewerten")}</button></div></article>`; };
    const group = (title: string, items: Snapshot["stops"]) => !items.length ? "" : html`<details class="stay-group" open><summary><strong>${title}</strong><span>${items.length}</span></summary>${items.length ? html`<div class="place-list">${items.map(card)}</div>` : html`<p class="muted">${lang.noPlaces ?? "Keine Orte gespeichert."}</p>`}</details>`;
    return html`<section class="place-section stay-management"><div class="actions compact-actions"><button type="button" @click=${() => { this.resetPlaceForm(); this.placeArrived = this.nowLocalDateTime(); this.openEditor("place-create", tripId); }}>${lang.create ?? "Hinzufügen"}</button></div>${group(lang.overnightPlaces ?? "Übernachtungsplätze", overnights)}${group(lang.places ?? "Zwischenstopps", stops)}${this.config.modules?.includes("drives") ? "" : this.renderInterruptions(lang, tripId)}${this.config.modules ? "" : this.renderSuggestions(lang, tripId)}</section>`;
  }
  private renderEditorDialog(lang: ReturnType<typeof messages>, tripId: string) {
    if (!this.editorKind) return "";
    const editingTrip = this.editorKind === "trip-edit";
    const editingDrive = this.editorKind === "drive-edit";
    const editingPlace = this.editorKind === "place-edit";
    const editingExpense = this.editorKind === "expense-edit";
    const rating = this.editorKind === "rating-edit";
    const title = editingTrip ? lang.edit : this.editorKind === "trip-create" ? lang.newTrip : editingDrive ? lang.edit : this.editorKind === "drive-create" ? lang.manualDrive : editingPlace ? lang.edit : this.editorKind === "place-create" ? (lang.places ?? "Ort hinzufügen") : editingExpense ? lang.edit : this.editorKind === "expense-create" ? lang.expenses : (lang.ratingEdit ?? "Bewertung");
    const error = this.actionError || this.loadError;
    const close = () => this.closeEditor();
    return html`<dialog class="editor-dialog" aria-labelledby="editor-dialog-title" @cancel=${(event: Event) => { event.preventDefault(); close(); }}>
      <form @submit=${(event: SubmitEvent) => { event.preventDefault();
        if (this.editorKind === "trip-create") void this.addTrip();
        else if (editingTrip) { const item = this.snapshot?.trips.find((entry) => entry.id === this.editingTripId); if (item) void this.saveTrip(item); }
        else if (this.editorKind === "drive-create") void this.addManualDrive(tripId);
        else if (editingDrive) { const item = [...(this.snapshot?.drives ?? []), ...(this.snapshot?.available_drives ?? [])].find((entry) => entry.id === this.editingDriveId); if (item) void this.saveManualDrive(item, tripId); }
        else if (this.editorKind === "place-create" || editingPlace) void this.savePlace(tripId);
        else if (this.editorKind === "expense-create") void this.addExpense(tripId);
        else if (editingExpense) { const item = (this.snapshot?.expenses ?? []).find((entry) => entry.id === this.editingExpenseId); if (item) void this.saveExpense(item); }
        else if (rating && this.ratingPlaceId) void this.saveRating(this.ratingPlaceId, tripId);
      }}>
        <h3 id="editor-dialog-title">${title}</h3>
        ${this.discardPrompt ? html`<div class="warning" role="alert"><strong>${lang.unsavedTripChange ?? "Ungespeicherte Änderungen verwerfen?"}</strong><div class="actions"><button type="button" @click=${() => { this.discardPrompt = false; this.requestUpdate(); }}>${lang.cancel}</button><button type="button" class="secondary" @click=${() => { this.editingTripId = ""; this.editingDriveId = ""; this.editingExpenseId = ""; this.resetPlaceForm(); this.ratingPlaceId = ""; this.closeEditor(true); }}>${lang.confirmDelete ?? "Verwerfen"}</button></div></div>` : html`
          ${error ? html`<p class="error" role="alert">${error}</p>` : ""}
          ${this.editorKind === "trip-create" ? html`<label>${lang.tripName}<input name="trip-title" placeholder=${this.defaultTitle()} .value=${this.tripTitle} @input=${(event: InputEvent) => { this.tripTitle = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.destination}<input .value=${this.destination} @input=${(event: InputEvent) => { this.destination = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.startDate}<input type="date" .value=${this.tripStartDate} @input=${(event: InputEvent) => { this.tripStartDate = (event.currentTarget as HTMLInputElement).value; this.requestUpdate(); this.markEditorDirty(); }}></label><label>${lang.endDate}<input type="date" .value=${this.tripEndDate} @input=${(event: InputEvent) => { this.tripEndDate = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label>` : ""}
          ${editingTrip ? html`<label>${lang.tripName}<input name="trip-title" required .value=${this.editingTripTitle} @input=${(event: InputEvent) => { this.editingTripTitle = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.destination}<input .value=${this.editingDestination} @input=${(event: InputEvent) => { this.editingDestination = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.startDate}<input type="date" .value=${this.editingStartDate} @input=${(event: InputEvent) => { this.editingStartDate = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.endDate}<input type="date" .value=${this.editingEndDate} @input=${(event: InputEvent) => { this.editingEndDate = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label>` : ""}
          ${editingTrip || this.editorKind === "trip-create" ? this.routeFields() : ""}
          ${this.editorKind === "drive-create" ? this.renderDriveEditorFields(lang, false) : editingDrive ? this.renderDriveEditorFields(lang, true) : ""}
          ${this.editorKind === "place-create" || editingPlace ? this.renderPlaceEditorFields(lang) : ""}
          ${this.editorKind === "expense-create" ? this.renderExpenseEditorFields(lang, false) : editingExpense ? this.renderExpenseEditorFields(lang, true) : ""}
          ${rating ? html`${this.scorePicker()}<details><summary>${this.de ? "Einzelbewertungen" : "Details"}</summary>${this.starPicker(lang.ratingAccess ?? "Anfahrt", this.ratingAccess, (value) => { this.ratingAccess = value; this.markEditorDirty(); })}${this.starPicker(lang.ratingSpace ?? "Platzgröße", this.ratingSpace, (value) => { this.ratingSpace = value; this.markEditorDirty(); })}${this.starPicker(lang.ratingFacilities ?? "Ausstattung", this.ratingFacilities, (value) => { this.ratingFacilities = value; this.markEditorDirty(); })}${this.starPicker(lang.ratingSurroundings ?? "Umgebung", this.ratingSurroundings, (value) => { this.ratingSurroundings = value; this.markEditorDirty(); })}</details><label>${lang.ratingComment ?? "Kommentar"}<textarea .value=${this.ratingText} @input=${(event: InputEvent) => { this.ratingText = (event.currentTarget as HTMLTextAreaElement).value; this.markEditorDirty(); }}></textarea></label>` : ""}
          <div class="dialog-actions"><button type="button" class="secondary" @click=${close}>${lang.cancel}</button><button type="submit" ?disabled=${this.ratingSaving || this.placeSaving || this.manualSaving || this.tripSaving || Boolean(this.driveSavingId) || Boolean(this.expenseSavingId)}>${this.tripSaving ? lang.saving : lang.save}</button></div>
        `}
      </form>
    </dialog>`;
  }
  private renderDriveEditorFields(lang: ReturnType<typeof messages>, editing: boolean) {
    const occurred = editing ? this.editingDriveOccurredAt : this.manualOccurredAt;
    return html`<label>${lang.driveStart}<input type="datetime-local" required .value=${occurred} @input=${(event: InputEvent) => { if (editing) this.editingDriveOccurredAt = (event.currentTarget as HTMLInputElement).value; else this.manualOccurredAt = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.startLocation}<input required .value=${editing ? this.editingDriveStartLocation : this.manualStartLocation} @input=${(event: InputEvent) => { if (editing) this.editingDriveStartLocation = (event.currentTarget as HTMLInputElement).value; else this.manualStartLocation = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.endLocation}<input required .value=${editing ? this.editingDriveEndLocation : this.manualEndLocation} @input=${(event: InputEvent) => { if (editing) this.editingDriveEndLocation = (event.currentTarget as HTMLInputElement).value; else this.manualEndLocation = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.distanceKm}<input required type="number" min="0" step="0.1" inputmode="decimal" .value=${editing ? this.editingDriveDistanceKm : this.manualDistanceKm} @input=${(event: InputEvent) => { if (editing) this.editingDriveDistanceKm = (event.currentTarget as HTMLInputElement).value; else this.manualDistanceKm = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.durationMinutes}<input type="number" min="0" step="1" .value=${editing ? this.editingDriveDurationMinutes : this.manualDurationMinutes} @input=${(event: InputEvent) => { if (editing) this.editingDriveDurationMinutes = (event.currentTarget as HTMLInputElement).value; else this.manualDurationMinutes = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label>`;
  }
  private renderPlaceEditorFields(lang: ReturnType<typeof messages>) {
    const categories = this.placeOptions(this.placeType);
    return html`<label>${lang.placeName ?? "Name"}<input name="place-name" placeholder=${placeCategoryLabel(this.placeType, this.hass)} .value=${this.placeName} @input=${(event: InputEvent) => { this.placeName = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.placeCategory ?? "Kategorie"}<select .value=${this.placeType} @change=${(event: Event) => { this.placeType = (event.currentTarget as HTMLSelectElement).value; this.markEditorDirty(); this.requestUpdate(); }}>${categories}</select></label><label>${lang.placeArrived ?? "Ankunft"}<input required type="datetime-local" .value=${this.placeArrived} @input=${(event: InputEvent) => { this.placeArrived = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.placeDeparted ?? "Abfahrt"}<input type="datetime-local" .value=${this.placeDeparted} @input=${(event: InputEvent) => { this.placeDeparted = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.placeWebsite ?? "Webseite"}<input type="url" .value=${this.placeWebsite} @input=${(event: InputEvent) => { this.placeWebsite = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>${lang.placeAddress ?? "Adresse"}<input .value=${this.placeAddress} @input=${(event: InputEvent) => { this.placeAddress = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><details><summary>GPS</summary><label>Latitude<input inputmode="decimal" .value=${this.placeLatitude} @input=${(event: InputEvent) => { this.placeLatitude = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label><label>Longitude<input inputmode="decimal" .value=${this.placeLongitude} @input=${(event: InputEvent) => { this.placeLongitude = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label></details><label>${lang.placeDescription ?? "Notizen"}<textarea .value=${this.placeDescription} @input=${(event: InputEvent) => { this.placeDescription = (event.currentTarget as HTMLTextAreaElement).value; this.markEditorDirty(); }}></textarea></label>`;
  }
  private renderExpenseEditorFields(lang: ReturnType<typeof messages>, editing: boolean) {
    const date = editing ? this.editingExpenseDate : this.expenseDate; const time = editing ? this.editingExpenseTime : this.expenseTime; const enabled = editing ? this.editingExpenseTimeEnabled : this.expenseTimeEnabled; const selectedCategory = editing ? this.editingCategory : this.category;
    const fuel = editing ? this.editingFuel : this.fuel; const showFuel = selectedCategory === "fuel";
    const selectedServices = editing ? this.editingExpenseServices : this.expenseServices; const showServices = selectedCategory === "water_waste";
    const note = editing ? this.editingExpenseNote : this.expenseNote;
    const toggleService = (service: string, checked: boolean) => { const next = checked ? [...new Set([...selectedServices, service])] : selectedServices.filter((value) => value !== service); if (editing) this.editingExpenseServices = next; else this.expenseServices = next; this.markEditorDirty(); this.requestUpdate(); };
    const places = this.snapshot?.stops ?? [];
    const selected = places.find(p => p.id === this.expensePlace);
    return html`<label>${lang.amount}<input ${showFuel ? "" : "required"} type="number" min="0" step="0.01" inputmode="decimal" .value=${fuel.amount} @input=${(event: InputEvent) => { if (showFuel) this.setFuel("amount", (event.currentTarget as HTMLInputElement).value, editing); else if (editing) { this.editingAmount = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); } else this.setExpenseAmount((event.currentTarget as HTMLInputElement).value); }}></label>${showFuel ? html`<label>${lang.fuelLiters ?? "Getankte Liter (l)"}<input type="text" inputmode="decimal" .value=${fuel.liters} @input=${(event: InputEvent) => this.setFuel("liters", (event.currentTarget as HTMLInputElement).value, editing)}></label><label>${lang.fuelPrice ?? "Literpreis (€/l)"}<input type="text" inputmode="decimal" .value=${fuel.price} @input=${(event: InputEvent) => this.setFuel("price", (event.currentTarget as HTMLInputElement).value, editing)}></label>` : ""}<label>${lang.category}<select .value=${selectedCategory} @change=${(event: Event) => { const value = (event.currentTarget as HTMLSelectElement).value; if (editing) this.setEditingExpenseCategory(value); else this.setExpenseCategory(value); this.markEditorDirty(); }}>${this.categoryOptions(selectedCategory).map((item) => html`<option value=${item} ?selected=${item === selectedCategory}>${categoryLabel(item, this.hass)}</option>`)}</select></label><label style="grid-column:1/-1;min-width:0">${this.de ? "Zuordnung" : "Assign to"}
      <select name="expense-place" style="min-width:0;width:100%;max-width:100%" @change=${(e: Event) => { this.fixedPlace = true; this.expensePlace = (e.target as HTMLSelectElement).value; this.markEditorDirty(); this.requestUpdate(); }}>
        <option value="" ?selected=${!this.expensePlace}>${this.de ? "Gesamte Reise" : "Whole trip"}</option>
        ${places.map(p => html`<option value=${p.id} ?selected=${p.id === this.expensePlace}>${this.placeLabel(p)}</option>`)}
      </select>
      ${selected ? html`<small style="white-space:normal;overflow-wrap:anywhere">${this.placeLabel(selected)}</small>` : ""}
    </label>${showServices ? html`<fieldset class="expense-services"><legend>${lang.services ?? "Leistungen (optional)"}</legend>${EXPENSE_SERVICE_IDS.map((service) => html`<label class="inline-check"><input type="checkbox" .checked=${selectedServices.includes(service)} @change=${(event: Event) => toggleService(service, (event.currentTarget as HTMLInputElement).checked)}> ${serviceLabel(service, this.hass)}</label>`)}</fieldset>` : ""}<label>${lang.expenseNote ?? "Bemerkung (optional)"}<textarea rows="4" maxlength="2000" aria-describedby="expense-note-hint" .value=${note} @input=${(event: InputEvent) => { if (editing) this.editingExpenseNote = (event.currentTarget as HTMLTextAreaElement).value; else this.expenseNote = (event.currentTarget as HTMLTextAreaElement).value; this.markEditorDirty(); }}></textarea><small id="expense-note-hint" class="muted">${lang.expenseNoteHint ?? "Bis zu 2.000 Zeichen, Zeilenumbrüche sind möglich."}</small></label><label>${lang.expenseDate ?? "Tatsächliches Ausgabendatum"}<input type="date" ?required=${!editing || Boolean(date)} .value=${date} @input=${(event: InputEvent) => { if (editing) this.editingExpenseDate = (event.currentTarget as HTMLInputElement).value; else { this.expenseDate = (event.currentTarget as HTMLInputElement).value; this.matchExpensePlace(); this.requestUpdate(); } this.markEditorDirty(); }}></label><label class="inline-check"><input type="checkbox" .checked=${enabled} @change=${(event: Event) => { const checked = (event.currentTarget as HTMLInputElement).checked; if (editing) this.editingExpenseTimeEnabled = checked; else this.expenseTimeEnabled = checked; this.markEditorDirty(); }}> ${lang.expenseTime ?? "Uhrzeit erfassen"}</label>${enabled ? html`<label>${lang.time ?? "Uhrzeit"}<input type="time" .value=${time} @input=${(event: InputEvent) => { if (editing) this.editingExpenseTime = (event.currentTarget as HTMLInputElement).value; else this.expenseTime = (event.currentTarget as HTMLInputElement).value; this.markEditorDirty(); }}></label>` : ""}`;
  }
  render() { const lang = messages(this.hass); const trips = this.snapshot?.trips ?? []; if (this.embeddedSection() === "trip-create") return html`${this.renderEditorDialog(lang, "")}`; if (!this.embeddedTripId()) return html`${this.renderGpx(lang, trips, this.gpxPreview)}${this.renderPdfExport(lang, trips)}${this.activeTripId ? this.renderPlaces(lang, this.activeTripId) : ""}${this.renderLegacy()}${this.renderEditorDialog(lang, this.activeTripId)}${this.renderTripDeleteDialog(lang)}`; const scope = this.embeddedSection(); const embeddedTrip = trips.find((trip) => trip.id === this.embeddedTripId()); return html`${scope === "trip-actions" && embeddedTrip ? this.renderTripActions(lang, embeddedTrip) : ""}${scope === "gpx" ? this.renderGpx(lang, trips, this.gpxPreview) : ""}${scope === "pdf" ? this.renderPdfExport(lang, trips) : ""}${scope === "places" ? html`${this.activeTripId ? this.renderPlaces(lang, this.activeTripId) : ""}` : ""}${scope === "expenses" ? this.renderEmbeddedExpenses(lang) : ""}${this.renderEditorDialog(lang, this.embeddedTripId())}`; }
  private renderEmbeddedExpenses(lang: ReturnType<typeof messages>) { const expenses = this.snapshot?.expenses ?? []; const total = this.snapshot?.expense_summary?.total_minor !== undefined && this.snapshot.expense_summary.currency ? formatMoneyMinor(this.snapshot.expense_summary.total_minor, this.snapshot.expense_summary.currency, this.hass) : formatMoneyMinor(0, "EUR", this.hass); return html`<div class="embedded-expenses"><div class="actions compact-actions"><button type="button" @click=${() => this.startExpenseCreate(this.embeddedTripId())}>${lang.create ?? "Hinzufügen"}</button></div>${expenses.map((expense) => this.renderExpense(expense, lang))}<p class="total"><strong>${lang.total}: ${total}</strong></p></div>`; }
  private renderLegacySource() {
    const lang = messages(this.hass); const trips = this.snapshot?.trips ?? []; const expenses = this.snapshot?.expenses ?? []; const summary = this.snapshot?.expense_summary;
    const total = summary?.mixed_currency ? lang.mixedCurrency : summary?.total_minor !== undefined && summary.currency ? formatMoneyMinor(summary.total_minor, summary.currency, this.hass) : formatMoneyMinor(0, "EUR", this.hass); const error = this.actionError || this.loadError;
    const gpx = this.gpxPreview;
    return html`<ha-card><h2>${lang.manager}</h2>${error ? html`<p class="error" role="alert">${error}</p>` : ""}<section class="gpx-import"><h3>${lang.gpxImport}</h3><input type="file" accept=".gpx,application/gpx+xml,application/xml" @change=${(event: Event) => this.readGPX(event)} ?disabled=${this.gpxBusy}><p class="muted">${this.gpxName || lang.gpxPrivacy}</p>${this.gpxError ? html`<p class="error" role="alert">${this.gpxError}</p>` : ""}${gpx ? html`<div class="gpx-preview"><strong>${gpx.drives.length} ${lang.gpxSections}, ${gpx.points.length} ${lang.gpxPoints}</strong><ul>${gpx.drives.map((drive) => html`<li><label><input type="checkbox" .checked=${this.gpxSelected.has(drive.key)} @change=${(event: Event) => { const checked = (event.currentTarget as HTMLInputElement).checked; checked ? this.gpxSelected.add(drive.key) : this.gpxSelected.delete(drive.key); this.requestUpdate(); }}> ${formatDateTime(drive.started_at, this.hass)} – ${formatDateTime(drive.ended_at, this.hass)} · ${(drive.distance_m / 1000).toFixed(1)} km · ${formatDuration(drive.duration_seconds, this.hass)}</label></li>`)}</ul>${gpx.warnings.length ? html`<p class="muted">${lang.gpxWarnings}: ${gpx.warnings.join(", ")}</p>` : ""}${gpx.conflicts.duplicate_file ? html`<p class="error" role="alert">${lang.gpxDuplicate}</p>` : html`<button type="button" @click=${() => this.confirmGPX()} ?disabled=${this.gpxBusy || this.gpxSelected.size === 0}>${this.gpxBusy ? lang.saving : lang.gpxConfirm}</button>`}</div>` : ""}</section><section><h3>${lang.newTrip}</h3><div class="form-grid"><input aria-label=${lang.tripName} placeholder=${lang.tripName} .value=${this.tripTitle} @input=${(event: InputEvent) => this.tripTitle = (event.target as HTMLInputElement).value}><input aria-label=${lang.destination} placeholder=${lang.destination} .value=${this.destination} @input=${(event: InputEvent) => this.destination = (event.target as HTMLInputElement).value}><label>${lang.startDate}<input type="date" .value=${this.tripStartDate} @input=${(event: InputEvent) => this.tripStartDate = (event.currentTarget as HTMLInputElement).value}></label><label>${lang.endDate}<input type="date" .value=${this.tripEndDate} @input=${(event: InputEvent) => this.tripEndDate = (event.currentTarget as HTMLInputElement).value}></label><button type="button" @click=${() => this.addTrip()}>${lang.create}</button></div></section><section><h3>${lang.trips}</h3>${trips.length ? trips.map((trip) => html`<article class="trip"><div class="row"><strong>${trip.title}</strong><span class="muted">${trip.destination || ""} · ${statusLabel(trip.status, this.hass)} · ${formatTripPeriod(trip, this.hass) || lang.period}</span></div>${this.editingTripId === trip.id ? html`<form class="form-grid" @submit=${(event: SubmitEvent) => { event.preventDefault(); void this.saveTrip(trip); }}><input aria-label=${lang.tripName} .value=${this.editingTripTitle} @input=${(event: InputEvent) => this.editingTripTitle = (event.currentTarget as HTMLInputElement).value}><input aria-label=${lang.destination} .value=${this.editingDestination} @input=${(event: InputEvent) => this.editingDestination = (event.currentTarget as HTMLInputElement).value}><label>${lang.startDate}<input type="date" .value=${this.editingStartDate} @input=${(event: InputEvent) => this.editingStartDate = (event.currentTarget as HTMLInputElement).value}></label><label>${lang.endDate}<input type="date" .value=${this.editingEndDate} @input=${(event: InputEvent) => this.editingEndDate = (event.currentTarget as HTMLInputElement).value}></label><button type="submit">${lang.save}</button><button type="button" class="secondary" @click=${() => this.cancelTripEdit()}>${lang.cancel}</button></form>` : html`<div class="actions"><button type="button" class="secondary" @click=${() => this.startTripEdit(trip)}>${lang.edit}</button><button type="button" class="secondary" @click=${() => this.removeTrip(trip.id)}>${this.confirmingTripId === trip.id ? lang.confirmDelete : lang.remove}</button>${trip.status === "planned" || trip.status === "paused" ? html`<button type="button" @click=${() => this.changeStatus(trip.id, "active")}>${lang.resume}</button>` : ""}${trip.status === "active" ? html`<button type="button" class="secondary" @click=${() => this.changeStatus(trip.id, "paused")}>${lang.pause}</button><button type="button" @click=${() => this.changeStatus(trip.id, "completed")}>${lang.complete}</button>` : ""}<button type="button" class="secondary" @click=${() => this.toggleTripDetails(trip.id)}>${this.selected === trip.id ? lang.close : lang.details}</button></div>`}${this.selected === trip.id ? html`<div class="details"><h4>${lang.assignedDrives}</h4>${(this.snapshot?.drives ?? []).length ? (this.snapshot?.drives ?? []).map((drive) => this.renderDrive(drive, trip.id, lang)) : html`<p class="muted">${lang.noDrives}</p>`}<h4>${lang.freeDrives}</h4>${(this.snapshot?.available_drives ?? []).length ? (this.snapshot?.available_drives ?? []).map((drive) => this.renderDrive(drive, trip.id, lang)) : html`<p class="muted">${lang.noDrives}</p>`}<h4>${lang.manualDrive}</h4><div class="form-grid"><label>${lang.driveStart}<input type="datetime-local" .value=${this.manualOccurredAt} @input=${(event: InputEvent) => this.manualOccurredAt = (event.currentTarget as HTMLInputElement).value}></label><input aria-label=${lang.startLocation} placeholder=${lang.startLocation} .value=${this.manualStartLocation} @input=${(event: InputEvent) => this.manualStartLocation = (event.currentTarget as HTMLInputElement).value}><input aria-label=${lang.endLocation} placeholder=${lang.endLocation} .value=${this.manualEndLocation} @input=${(event: InputEvent) => this.manualEndLocation = (event.currentTarget as HTMLInputElement).value}><input aria-label=${lang.distanceKm} type="number" min="0" step="0.1" inputmode="decimal" placeholder=${lang.distanceKm} .value=${this.manualDistanceKm} @input=${(event: InputEvent) => this.manualDistanceKm = (event.currentTarget as HTMLInputElement).value}><input aria-label=${lang.durationMinutes} type="number" min="0" step="1" placeholder=${lang.durationMinutes} .value=${this.manualDurationMinutes} @input=${(event: InputEvent) => this.manualDurationMinutes = (event.currentTarget as HTMLInputElement).value}><button type="button" @click=${() => this.addManualDrive(trip.id)} ?disabled=${this.manualSaving}>${this.manualSaving ? lang.saving : lang.createDrive}</button></div><h4>${lang.expenses}</h4><div class="expense-form create-form"><input aria-label=${lang.amount} type="number" min="0" step="0.01" inputmode="decimal" placeholder="EUR" .value=${this.amount} @input=${(event: InputEvent) => this.setExpenseAmount((event.currentTarget as HTMLInputElement).value)}><select aria-label=${lang.category} .value=${this.category} @change=${(event: Event) => this.setExpenseCategory((event.currentTarget as HTMLSelectElement).value)}>${EXPENSE_CATEGORIES.map((item) => html`<option value=${item}>${categoryLabel(item, this.hass)}</option>`)}</select><button type="button" @click=${() => this.addExpense(trip.id)}>${lang.save}</button></div>${expenses.map((expense) => this.renderExpense(expense, lang))}<p class="total"><strong>${lang.total}: ${total}</strong></p></div>` : ""}</article>`) : html`<p class="muted">${lang.noTrip}</p>`}</section></ha-card>`;
  }
  private renderLegacyOld() {
    const lang = messages(this.hass); const trips = this.snapshot?.trips ?? [];
    return html`<ha-card><h2>${lang.manager}</h2>${this.actionError || this.loadError ? html`<p class="error" role="alert">${this.actionError || this.loadError}</p>` : ""}<section><h3>${lang.trips}</h3>${trips.length ? trips.map((trip) => html`<article class="trip"><div class="row"><strong>${trip.title}</strong><span class="muted">${trip.destination || ""} · ${statusLabel(trip.status, this.hass)} · ${formatTripPeriod(trip, this.hass) || lang.period}</span></div><div class="actions compact-actions"><button type="button" class="secondary" @click=${() => this.startTripEdit(trip)}>${lang.edit}</button><button type="button" class="secondary" @click=${() => this.removeTrip(trip.id)}>${this.confirmingTripId === trip.id ? lang.confirmDelete : lang.remove}</button><button type="button" class="secondary" @click=${() => this.toggleTripDetails(trip.id)}>${this.selected === trip.id ? lang.close : lang.details}</button></div>${this.selected === trip.id ? html`<div class="details"><h4>${lang.assignedDrives}</h4>${(this.snapshot?.drives ?? []).map((drive) => this.renderDrive(drive, trip.id, lang))}<h4>${lang.expenses}</h4>${(this.snapshot?.expenses ?? []).map((expense) => this.renderExpense(expense, lang))}<p class="total"><strong>${lang.total}: ${formatMoneyMinor(this.snapshot?.expense_summary?.total_minor ?? 0, this.snapshot?.expense_summary?.currency ?? "EUR", this.hass)}</strong></p></div>` : ""}</article>`) : html`<p class="muted">${lang.noTrip}</p>`}</section></ha-card>`;
  }
  private renderLegacy() {
    const lang = messages(this.hass);
    return html`<div class="manager-shell"><div class="editor-toolbar"><button type="button" @click=${() => this.startTripCreate()}>${lang.newTrip ?? "Reise hinzufügen"}</button>${this.activeTripId ? html`<button type="button" class="secondary" @click=${() => this.startManualDriveCreate(this.activeTripId)}>${lang.createDrive ?? "Fahrt hinzufügen"}</button><button type="button" class="secondary" @click=${() => this.startExpenseCreate(this.activeTripId)}>${lang.expenses ?? "Kosten hinzufügen"}</button>` : ""}</div>${this.renderLegacyOld()}${this.renderDriveDeleteDialog(lang)}</div>`;
  }
}

ManagerCard.styles = [TravelCard.styles, css`section{margin-top:16px}.gpx-preview{padding:8px;background:var(--secondary-background-color)}.trip{display:grid;gap:8px;padding:12px 0;border-bottom:1px solid var(--divider-color)}.row,.drive-row{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}.expense-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--divider-color);min-width:0}.expense-info{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:baseline;min-width:0;overflow-wrap:anywhere}.expense-date{color:var(--secondary-text-color);font-size:.88em}.expense-amount{white-space:nowrap}.expense-actions{margin-top:0;justify-content:flex-end}.details{padding:8px;background:var(--secondary-background-color)}h4{margin:12px 0 4px}.link{min-height:30px;padding:4px 8px;font-size:.9em}.form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:8px;align-items:end}.form-grid input,.form-grid select{min-width:0;width:100%;box-sizing:border-box}.form-grid label{display:grid;gap:4px;font-size:.9em}.inline-check{display:flex!important;align-items:center;gap:6px;min-height:40px}.inline-check input{width:1.1rem!important;min-height:1.1rem!important;flex:0 0 auto}.expense-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(7rem,10rem) auto;gap:8px;align-items:center;width:100%}.expense-form input,.expense-form select{min-width:0;width:100%;box-sizing:border-box}.create-form{grid-template-columns:minmax(7rem,10rem) minmax(0,1fr) auto}.total{margin:12px 0 0;text-align:right}.editor-toolbar,.compact-actions{display:flex;flex-wrap:wrap;gap:8px}.editor-dialog{width:min(36rem,calc(100vw - 2rem));max-height:calc(100dvh - 2rem);overflow:hidden;padding:0;border:0;border-radius:12px;color:var(--primary-text-color);background:var(--card-background-color)}.editor-dialog::backdrop{background:rgb(0 0 0 / .5)}.editor-dialog form{display:grid;gap:12px;padding:18px;max-height:calc(100dvh - 2rem);overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.editor-dialog label{display:grid;gap:5px}.editor-dialog input,.editor-dialog select,.editor-dialog textarea{box-sizing:border-box;width:100%;min-height:40px;padding:8px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:7px;font:inherit}.editor-dialog textarea{min-height:5rem}.dialog-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}.editor-dialog button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}@media(max-width:650px){.editor-toolbar button,.dialog-actions button{flex:1 1 100%}.editor-dialog{width:calc(100vw - 1rem);max-height:calc(100dvh - 1rem)}.editor-dialog form{padding:14px;max-height:calc(100dvh - 1rem)}.expense-row{grid-template-columns:1fr;gap:6px}.expense-info{grid-template-columns:minmax(0,1fr) auto}.expense-date{grid-column:1 / -1}.expense-actions{justify-content:flex-start}.total{text-align:left}}`] as any;
ManagerCard.styles = [...(ManagerCard.styles as any), css`.gpx-import:not(.gpx-explicit){display:none}.gpx-import.gpx-explicit label{display:grid;gap:4px}.gpx-import.gpx-explicit select{min-width:0;max-width:100%;padding:6px}.gpx-drive-list{display:grid;gap:6px;margin:8px 0}.pdf-export{margin-top:16px;padding-top:12px;border-top:1px solid var(--divider-color)}.pdf-export-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.interruption-row{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--divider-color)}.interruption-row>div{display:grid;gap:4px;min-width:0}.interruption-copy{overflow-wrap:anywhere}.interruption-row>.actions{margin-top:0;justify-content:flex-end}.candidate-label{font-size:.9em}.stay-management{display:grid;gap:10px}.stay-group{border:1px solid var(--divider-color);border-radius:8px;padding:8px}.stay-group>summary,.place-section details>summary{cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:baseline}.place-list{display:grid;gap:8px}.place-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 0;border-bottom:1px solid var(--divider-color);min-width:0}.place-row>div:first-child{display:grid;gap:4px;min-width:0;overflow-wrap:anywhere}.place-row strong,.place-row span,.place-row a{overflow-wrap:anywhere}.place-row .actions{margin-top:0;align-items:start;justify-content:flex-end}.warning{padding:8px;background:var(--warning-color,#ff9800);color:var(--primary-text-color)}.star-picker{border:0;padding:0;margin:0;min-width:0}.star-picker legend{font-size:.9em;color:var(--secondary-text-color)}.star-picker [role=radiogroup]{display:flex;gap:2px}.star-button{min-height:38px;min-width:38px;padding:2px;background:transparent;color:var(--secondary-text-color);font-size:1.6rem;line-height:1}.star-button[data-selected]{color:var(--primary-color)}.star-button:hover{color:var(--primary-color)}@media(max-width:500px){.form-grid{grid-template-columns:1fr}.form-grid textarea{min-height:5rem}.place-section .form-grid{gap:10px}.place-section .actions{display:grid;grid-template-columns:1fr}.place-section .actions button{width:100%}.stay-management>.compact-actions,.stay-management .place-row .compact-actions{display:flex;grid-template-columns:none}.stay-management>.compact-actions button,.stay-management .place-row .compact-actions button{width:auto;min-height:38px}.place-row{grid-template-columns:1fr;gap:8px}.place-row .actions{justify-content:flex-start;flex-wrap:wrap}.interruption-row{align-items:stretch;flex-direction:column}.interruption-row>.actions{justify-content:flex-start}.interruption-row button{width:auto;min-height:38px}.pdf-export-row button{width:100%}}`] as any;
ManagerCard.styles = [...(ManagerCard.styles as any), css`.trip-management{margin-top:12px}.trip-actions{margin-top:0}.trip-actions-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:0}.trip-action{box-sizing:border-box;width:100%;min-width:0;min-height:44px;padding:10px 12px;border-radius:8px;font:inherit;font-size:.95rem;line-height:1.2;overflow-wrap:anywhere;white-space:normal}.trip-action-primary{color:var(--text-primary-color,#fff);background:var(--primary-color)}.trip-action-secondary{color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color)}.trip-delete-action{margin-top:10px;padding-top:10px;border-top:1px solid var(--divider-color)}.trip-delete-action .trip-action{color:var(--text-primary-color,#fff)!important;background:var(--error-color,#c62828)!important;border-color:transparent}.trip-delete-dialog{width:min(34rem,calc(100vw - 2rem));max-width:calc(100vw - 2rem);padding:0;border:0;border-radius:12px;color:var(--primary-text-color);background:var(--card-background-color)}.trip-delete-dialog::backdrop{background:rgb(0 0 0 / .5)}.trip-delete-dialog form{display:grid;gap:12px;padding:18px}.trip-delete-dialog ul{margin:0;padding-inline-start:1.2rem}.trip-delete-dialog .dialog-actions{margin-top:4px}@media(max-width:420px){.trip-actions-grid{grid-template-columns:1fr}}@media(max-width:650px){.trip-delete-dialog{width:calc(100vw - 1rem);max-width:calc(100vw - 1rem)}}`] as any;
ManagerCard.styles = [...(ManagerCard.styles as any), css`.drive-delete-dialog{width:min(34rem,calc(100vw - 2rem));max-width:calc(100vw - 2rem);padding:0;border:0;border-radius:12px;color:var(--primary-text-color);background:var(--card-background-color)}.drive-delete-dialog::backdrop{background:rgb(0 0 0 / .5)}.drive-delete-dialog form{display:grid;gap:12px;padding:18px}.drive-delete-dialog dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;margin:0}.drive-delete-dialog dt{color:var(--secondary-text-color)}.drive-delete-dialog dd{margin:0}.danger-link{color:var(--error-color,#c62828)}.danger{color:var(--text-primary-color,#fff);background:var(--error-color,#c62828)}@media(max-width:650px){.drive-delete-dialog{width:calc(100vw - 1rem);max-width:calc(100vw - 1rem)}}`] as any;
(ManagerCard as any).styles = [...((ManagerCard as any).styles || []), css`.expense-note{grid-column:1 / -1;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--primary-text-color);line-height:1.35}`];
defineOnce("camper-travel-journal-manager-card", ManagerCard);
