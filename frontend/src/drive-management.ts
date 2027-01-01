import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { defineOnce } from "./base-card";
import {
  assignSelectedDrives, clearDriveOperation, createTripFromDrives, list, listDriveHistory,
  listTripSuggestions, reviewTripStay, saveDriveOperation, subscribeDrives,
  type Drive, type DriveCategory, type DriveFilter, type DrivePage, type Hass, type StayReview,
  type StopSuggestion, type Trip, type TripSuggestions, type Vehicle,
} from "./api";
import { driveMessages } from "./drive-management-i18n";
import { formatDecimal, formatDuration } from "./i18n";
import { notifyTravelChanged } from "./expense-events";

const categories: DriveCategory[] = ["workshop", "maintenance", "supply", "other"];
const filters: DriveFilter[] = ["all", "unassigned", "trip", "classified", ...categories];
const reviewActions: StayReview[] = ["fuel_stop", "disposal_stop", "overnight", "destination", "break_stop", "place", "dismiss"];

type Mode = "history" | "suggestions";
type Editor = "trip" | "assign" | "operation";

class DriveManagement extends LitElement {
  static properties = {
    hass: {}, vehicleId: {}, vehicles: {}, trip: {}, mode: {}, revision: {},
  };
  declare hass?: Hass;
  declare vehicleId: string;
  declare vehicles: Vehicle[];
  declare trip?: Trip;
  declare mode: Mode;
  declare revision: number;

  private filterVehicle = "";
  private kind: DriveFilter = "unassigned";
  private startDate = "";
  private endDate = "";
  private descending = true;
  private offset = 0;
  private stayOffset = 0;
  private request = 0;
  private loading = false;
  private saving = false;
  private loadError = false;
  private error = "";
  private history?: DrivePage;
  private proposals?: TripSuggestions;
  private targetTrips: Trip[] = [];
  private targetVehicle = "";
  private selected = new Map<string, Drive>();
  private reviewing = false;
  private reviewedStay?: StopSuggestion;
  private editor?: Editor;
  private editingOperation?: Drive;
  private subscription = 0;
  private unsubscribe?: () => void;

  constructor() {
    super();
    this.vehicleId = "";
    this.vehicles = [];
    this.mode = "history";
    this.revision = 0;
  }

  private get currentVehicle() { return this.mode === "history" ? this.filterVehicle || this.vehicleId : this.vehicleId; }
  private get copy() { return driveMessages(this.hass); }
  private get zone() { return this.history?.time_zone || this.proposals?.time_zone || "UTC"; }
  private get shownDrives() { return this.mode === "history" ? this.history?.drives ?? [] : this.proposals?.drives ?? []; }

  disconnectedCallback() {
    this.request++;
    this.subscription++;
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    super.disconnectedCallback();
  }

  connectedCallback() {
    super.connectedCallback();
    this.requestUpdate("vehicleId");
  }

  protected updated(changes: PropertyValues) {
    const previous = changes.get("hass") as Hass | undefined;
    const connectionChanged = changes.has("hass") && previous?.connection !== this.hass?.connection;
    const oldTrip = changes.get("trip") as Trip | undefined;
    const tripChanged = changes.has("trip") && (
      oldTrip?.id !== this.trip?.id || oldTrip?.status !== this.trip?.status ||
      oldTrip?.start_date !== this.trip?.start_date || oldTrip?.end_date !== this.trip?.end_date ||
      oldTrip?.started_at !== this.trip?.started_at || oldTrip?.ended_at !== this.trip?.ended_at
    );
    if (changes.has("vehicleId") || changes.has("mode") || oldTrip && tripChanged) {
      this.clearSelection();
      this.offset = this.stayOffset = 0;
    }
    if (changes.has("vehicleId") || changes.has("mode") || connectionChanged) this.subscribe();
    if (changes.has("vehicleId") || changes.has("mode") || changes.has("revision") || connectionChanged || tripChanged) {
      void this.refresh();
    }
  }

  private subscribe() {
    const current = ++this.subscription;
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    if (!this.hass || !this.currentVehicle) return;
    void subscribeDrives(this.hass, this.currentVehicle, () => void this.refresh())?.then((stop) => {
      if (current !== this.subscription || !this.isConnected) stop();
      else this.unsubscribe = stop;
    }).catch(() => {});
  }

  private async refresh() {
    if (!this.hass || !this.currentVehicle || !this.isConnected) return;
    const request = ++this.request;
    const vehicle = this.currentVehicle;
    this.loading = true;
    this.loadError = false;
    this.requestUpdate();
    try {
      if (this.mode === "history") {
        const page = await listDriveHistory(this.hass, vehicle, {
          kind: this.kind, descending: this.descending, offset: this.offset,
          ...(this.startDate ? { start_date: this.startDate } : {}),
          ...(this.endDate ? { end_date: this.endDate } : {}),
        });
        if (request !== this.request) return;
        if (!Array.isArray(page.drives)) throw new Error("invalid_response");
        if (page.offset && page.offset >= page.total) {
          this.offset = Math.max(0, Math.floor((page.total - 1) / page.limit) * page.limit);
          void this.refresh();
          return;
        }
        this.history = page;
      } else if (this.trip) {
        const page = await listTripSuggestions(this.hass, vehicle, this.trip.id, this.offset, this.stayOffset);
        if (request !== this.request) return;
        if (!Array.isArray(page.stays)) throw new Error("invalid_response");
        if ((this.offset && this.offset >= page.free_count) || (this.stayOffset && this.stayOffset >= page.stay_count)) {
          this.offset = Math.min(this.offset, Math.max(0, Math.floor((page.free_count - 1) / page.limit) * page.limit));
          this.stayOffset = Math.min(this.stayOffset, Math.max(0, Math.floor((page.stay_count - 1) / page.limit) * page.limit));
          void this.refresh();
          return;
        }
        this.proposals = page;
      }
    } catch {
      if (request === this.request) this.loadError = true;
    } finally {
      if (request === this.request) {
        this.loading = false;
        this.requestUpdate();
      }
    }
  }

  private clearSelection() {
    this.selected.clear();
    this.editor = undefined;
    this.editingOperation = undefined;
    this.error = "";
    this.requestUpdate();
  }

  private select(drives: Drive[]) {
    const entries = new Map(this.selected);
    for (const drive of drives) entries.set(drive.id, drive);
    if (entries.size > 200) this.error = this.copy.selectionLimit;
    else {
      this.selected = entries;
      this.error = "";
    }
    this.requestUpdate();
  }

  private changeVehicle(value: string) {
    this.filterVehicle = value;
    this.history = undefined;
    this.clearSelection();
    this.offset = 0;
    this.subscribe();
    void this.refresh();
  }

  private refilter() {
    this.offset = 0;
    void this.refresh();
  }

  private dateTime(value?: string | null) {
    if (!value) return this.copy.unknown;
    return new Intl.DateTimeFormat(this.hass?.locale?.language, {
      timeZone: this.zone, dateStyle: "short", timeStyle: "short",
    }).format(new Date(value));
  }

  private localDate(value: string) {
    const parts = new Intl.DateTimeFormat("en", {
      timeZone: this.zone, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date(value));
    return ["year", "month", "day"].map((part) => parts.find((item) => item.type === part)?.value).join("-");
  }

  private distance(value: number) { return formatDecimal(value / 1000, 1, this.hass) + " km"; }
  private vehicleName() { return this.vehicles.find((item) => item.vehicle_id === this.currentVehicle)?.name || this.copy.vehicle; }
  private selectedDrives() { return [...this.selected.values()]; }
  private selectedDistance() { return this.selectedDrives().reduce((total, drive) => total + drive.distance_m, 0); }

  private async startEditor(editor: Editor, drive?: Drive) {
    this.editor = editor;
    this.error = "";
    this.editingOperation = drive;
    const vehicle = this.currentVehicle;
    if (editor === "assign" && this.hass && this.targetVehicle !== vehicle) {
      this.targetTrips = [];
      const response = await list(this.hass, vehicle, undefined, false).catch(() => undefined);
      if (vehicle !== this.currentVehicle || this.editor !== editor) return;
      if (response) {
        this.targetVehicle = vehicle;
        this.targetTrips = response.trips;
      } else this.error = this.copy.loadError;
    }
    this.requestUpdate();
  }

  private async write(operation: () => Promise<unknown>, tripId = "", clearSelection = true): Promise<boolean> {
    if (this.saving) return false;
    const vehicle = this.currentVehicle;
    this.saving = true;
    this.error = "";
    this.requestUpdate();
    try {
      await operation();
      if (clearSelection) this.clearSelection();
      this.reviewedStay = undefined;
      await this.refresh();
      notifyTravelChanged({ vehicleId: vehicle, tripId });
      return true;
    } catch (error) {
      const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
      this.error = Object.hasOwn(this.copy, code) ? this.copy[code as keyof typeof this.copy] : this.copy.saveError;
      return false;
    } finally {
      this.saving = false;
      this.requestUpdate();
    }
  }

  private submitSelected(event: SubmitEvent) {
    event.preventDefault();
    if (!this.hass) return;
    const hass = this.hass;
    const vehicle = this.currentVehicle;
    const data = new FormData(event.currentTarget as HTMLFormElement);
    const field = (name: string) => String(data.get(name) ?? "");
    const ids = [...this.selected.keys()];
    if (this.editor === "trip") {
      const details = Object.fromEntries(["title", "destination", "description", "start_date", "end_date"].map((name) => [name, field(name)]));
      if (!details.title.trim()) details.title = this.hass.locale?.language?.startsWith("de")
        ? "Reise ab " + details.start_date.split("-").reverse().join(".") : "Trip from " + details.start_date;
      let tripId = "";
      void this.write(async () => {
        const result = await createTripFromDrives(hass, vehicle, ids, details);
        tripId = result.trip_id;
      }).then((saved) => {
        if (saved) this.dispatchEvent(new CustomEvent("drive-trip-created", { bubbles: true, composed: true, detail: { tripId, vehicleId: vehicle } }));
      });
    } else if (this.editor === "operation") {
      const operationId = this.editingOperation?.operation_id || "";
      const fields = { category: field("category") as DriveCategory, title: field("title"), note: field("note") };
      void this.write(() => saveDriveOperation(hass, vehicle, fields, operationId, ids));
    } else {
      const tripId = this.trip?.id || field("trip_id");
      void this.write(() => assignSelectedDrives(hass, vehicle, tripId, ids, data.has("transfer")), tripId);
    }
  }

  private submitStay(event: SubmitEvent, stay: StopSuggestion) {
    event.preventDefault();
    if (!this.hass || !this.trip) return;
    const hass = this.hass;
    const trip = this.trip;
    const data = new FormData(event.currentTarget as HTMLFormElement);
    const action = String(data.get("action")) as StayReview;
    const name = String(data.get("name") ?? "").trim() || this.copy[action];
    void this.write(() => reviewTripStay(hass, this.currentVehicle, trip.id, stay.id, action, name), trip.id, false);
  }

  private renderPagination(total: number, limit: number, offset: number, set: (value: number) => void) {
    if (total <= limit) return nothing;
    return html`<div class="actions pagination">
      <button type="button" ?disabled=${!offset || this.loading} @click=${() => set(Math.max(0, offset - limit))}>${this.copy.prev}</button>
      <span>${this.copy.range} ${offset + 1}–${Math.min(offset + limit, total)} / ${total}</span>
      <button type="button" ?disabled=${offset + limit >= total || this.loading} @click=${() => set(offset + limit)}>${this.copy.next}</button>
    </div>`;
  }

  private renderDrive(drive: Drive, showOperation: boolean) {
    const selected = this.selected.has(drive.id);
    const midnight = drive.ended_at && this.localDate(drive.started_at) !== this.localDate(drive.ended_at);
    const selectDrive = () => {
      if (selected) {
        this.selected.delete(drive.id);
        this.requestUpdate();
      } else this.select([drive]);
    };
    const operation = drive.operation_id ? this.history?.operations?.[drive.operation_id] : undefined;
    return html`<article class="drive">
      <header>
        ${!drive.trip_id ? html`<label class="drive-check"><input type="checkbox" aria-label=${this.copy.selectDrive + " " + this.dateTime(drive.started_at)} .checked=${selected} ?disabled=${this.saving || this.loading} @change=${selectDrive}><strong>${this.dateTime(drive.started_at)}</strong></label>` :
          html`<strong>${this.dateTime(drive.started_at)} · ${this.copy.trip}</strong>`}
        <span>${this.distance(drive.distance_m)} · ${formatDuration(drive.duration_seconds ?? 0, this.hass)}</span>
      </header>
      <div>${this.copy.from} ${drive.start_label || this.copy.unknown}</div>
      <div>${this.copy.to} ${this.dateTime(drive.ended_at)} · ${drive.end_label || this.copy.unknown}</div>
      <div class="muted">${this.vehicleName()}${midnight ? " · " + this.copy.midnight : ""}${drive.crosses_trip_boundary ? " · " + this.copy.crosses : ""}</div>
      ${drive.category ? html`<div>${this.copy[drive.category]}${drive.operation_title ? " · " + drive.operation_title : ""}</div>` : nothing}
      ${showOperation && operation ? html`<div class="operation">
        <strong>${this.copy.activity} · ${operation.drive_count} · ${this.distance(operation.distance_m)}</strong>
        <div>${this.dateTime(operation.started_at)} – ${this.dateTime(operation.ended_at)}</div>
        ${drive.operation_note ? html`<p>${drive.operation_note}</p>` : nothing}
        <div class="actions">
          <button type="button" class="secondary" @click=${() => void this.startEditor("operation", drive)}>${this.copy.editOperation}</button>
          <button type="button" class="secondary" @click=${() => {
            if (this.hass && drive.operation_id && window.confirm(this.copy.confirmClear)) {
              void this.write(() => clearDriveOperation(this.hass!, this.currentVehicle, drive.operation_id!));
            }
          }}>${this.copy.clearOperation}</button>
        </div></div>` : nothing}
      ${drive.stop_suggestions?.length ? html`<ul>${drive.stop_suggestions.map((stay) => html`<li>${this.stayText(stay)}</li>`)}</ul>` : nothing}
      ${(drive.stop_suggestion_count ?? 0) > (drive.stop_suggestions?.length ?? 0)
        ? html`<div class="muted">${this.copy.stays} · ${drive.stop_suggestion_count}</div>` : nothing}
    </article>`;
  }

  private stayText(stay: StopSuggestion) {
    const departure = stay.display_departed_at || stay.departed_at;
    return html`${this.copy.arrival} ${this.dateTime(stay.arrived_at)} ·
      ${departure ? this.copy.departure + " " + this.dateTime(departure) + (stay.departure_estimated ? " (" + this.copy.estimated + ")" : "") : this.copy.ongoing}
      ${stay.duration_seconds ? " · " + formatDuration(stay.duration_seconds, this.hass) : ""}
      ${stay.drive_end_label || stay.place_label ? " · " + (stay.drive_end_label || stay.place_label) : ""}`;
  }

  private renderStay(stay: StopSuggestion) {
    return html`<article class="drive stay">
      <div>${this.stayText(stay)}</div>
      ${stay.drive_id ? html`<div class="muted">${this.copy.relatedDrive} · ${this.dateTime(stay.drive_started_at)}</div>` : nothing}
      ${stay.possible_overnight ? html`<strong>${this.copy.possibleOvernight}</strong>` : nothing}
      ${stay.overnight_gap ? html`<p class="muted">${this.copy.overnightGap}</p>` : nothing}
      ${this.reviewedStay?.id === stay.id ? html`<form class="form" @submit=${(event: SubmitEvent) => this.submitStay(event, stay)}>
        <label>${this.copy.category}<select name="action">${reviewActions.map((action) => html`<option value=${action} ?disabled=${action === "pause" && stay.pause_available === false}>${this.copy[action]}</option>`)}</select></label>
        <label>${this.copy.title}<input name="name" maxlength="200"></label>
        <div class="actions"><button ?disabled=${this.saving}>${this.copy.save}</button>
        <button type="button" class="secondary" @click=${() => { this.reviewedStay = undefined; this.requestUpdate(); }}>${this.copy.cancel}</button></div>
      </form>` : html`<div><button type="button" class="secondary" @click=${() => { this.reviewedStay = stay; this.requestUpdate(); }}>${this.copy.reviewStay}</button></div>`}
    </article>`;
  }

  private renderSelection() {
    const selectable = this.shownDrives.filter((drive) => !drive.trip_id);
    const count = this.selected.size;
    const classified = this.selectedDrives().some((drive) => drive.operation_id);
    if (!count && !selectable.length) return nothing;
    return html`<div class="selection">
      <div class="actions">
        ${selectable.length ? html`<button type="button" class="secondary" ?disabled=${this.saving || this.loading} @click=${() => this.select(selectable)}>${this.copy.selectVisible}</button>` : nothing}
        ${count ? html`<button type="button" class="secondary" @click=${() => this.clearSelection()} ?disabled=${this.saving}>${this.copy.clearSelection}</button>` : nothing}
      </div>
      ${count ? html`<p role="status">${this.copy.selected} ${count} · ${this.distance(this.selectedDistance())}</p>
        <div class="actions">
          ${this.mode === "suggestions" ? html`<button type="button" ?disabled=${this.saving} @click=${() => {
            if (this.hass && this.trip) void this.write(() => assignSelectedDrives(this.hass!, this.currentVehicle, this.trip!.id, [...this.selected.keys()]), this.trip.id);
          }}>${this.copy.assignSelected}</button>` :
            html`${!classified ? html`<button type="button" ?disabled=${this.saving} @click=${() => void this.startEditor("trip")}>${this.copy.newTrip}</button>
            <button type="button" class="secondary" ?disabled=${this.saving} @click=${() => void this.startEditor("operation")}>${this.copy.createOperation}</button>` : nothing}
            <button type="button" class="secondary" ?disabled=${this.saving} @click=${() => void this.startEditor("assign")}>${this.copy.assign}</button>`}
        </div>` : nothing}
    </div>`;
  }

  private renderEditor() {
    if (!this.editor) return nothing;
    const dates = this.selectedDrives().flatMap((drive) => [drive.started_at, drive.ended_at || drive.started_at]).map((value) => this.localDate(value)).sort();
    const stayCount = this.selectedDrives().reduce((total, drive) => total + (drive.stop_suggestion_count ?? drive.stop_suggestions?.length ?? 0), 0);
    const classified = this.selectedDrives().some((drive) => drive.operation_id);
    return html`<form class="form editor" @submit=${(event: SubmitEvent) => this.submitSelected(event)}>
      ${this.editor === "trip" ? html`
        <h4>${this.copy.newTrip}</h4>
        <p>${this.vehicleName()} · ${this.distance(this.selectedDistance())} · ${this.copy.stays} ${stayCount}</p>
        <label>${this.copy.title}<input name="title" placeholder=${dates[0]} maxlength="200"></label>
        <label>${this.copy.destination}<input name="destination" maxlength="200"></label>
        <div class="fields"><label>${this.copy.start}<input name="start_date" type="date" required .value=${dates[0] || ""}></label>
        <label>${this.copy.end}<input name="end_date" type="date" required .value=${dates.at(-1) || ""}></label></div>
        <label>${this.copy.description}<textarea name="description" rows="2" maxlength="2000"></textarea></label>` :
      this.editor === "operation" ? html`
        <h4>${this.editingOperation ? this.copy.editOperation : this.copy.createOperation}</h4>
        <label>${this.copy.category}<select name="category" .value=${this.editingOperation?.category || "workshop"}>${categories.map((category) => html`<option value=${category} ?selected=${category === (this.editingOperation?.category || "workshop")}>${this.copy[category]}</option>`)}</select></label>
        <label>${this.copy.title}<input name="title" maxlength="200" .value=${this.editingOperation?.operation_title || ""}></label>
        <label>${this.copy.note}<textarea name="note" rows="2" maxlength="2000" .value=${this.editingOperation?.operation_note || ""}></textarea></label>` :
      html`<h4>${this.copy.assign}</h4><label>${this.copy.chooseTrip}<select name="trip_id" required>
        <option value="">${this.copy.chooseTrip}</option>
        ${this.targetTrips.map((trip) => html`<option value=${trip.id}>${trip.title}${trip.start_date ? " · " + trip.start_date : ""}</option>`)}
      </select></label>${classified ? html`<label class="drive-check"><input name="transfer" type="checkbox" required>${this.copy.transfer}</label>` : nothing}`}
      <div class="actions"><button ?disabled=${this.saving}>${this.copy.save}</button>
      <button type="button" class="secondary" ?disabled=${this.saving} @click=${() => { this.editor = undefined; this.requestUpdate(); }}>${this.copy.cancel}</button></div>
    </form>`;
  }

  private renderHistory() {
    const page = this.history;
    const operations = new Set<string>();
    return html`<section aria-label=${this.copy.history}>
      <div class="fields">
        <label>${this.copy.vehicle}<select .value=${this.currentVehicle} ?disabled=${this.saving} @change=${(event: Event) => this.changeVehicle((event.target as HTMLSelectElement).value)}>
          ${this.vehicles.length ? this.vehicles.map((vehicle) => html`<option value=${vehicle.vehicle_id} ?selected=${vehicle.vehicle_id === this.currentVehicle}>${vehicle.name}</option>`) : html`<option value=${this.currentVehicle}>${this.vehicleName()}</option>`}
        </select></label>
        <label>${this.copy.filter}<select .value=${this.kind} ?disabled=${this.saving} @change=${(event: Event) => { this.kind = (event.target as HTMLSelectElement).value as DriveFilter; this.refilter(); }}>
          ${filters.map((filter) => html`<option value=${filter} ?selected=${filter === this.kind}>${this.copy[filter]}</option>`)}
        </select></label>
        <label>${this.copy.start}<input type="date" .value=${this.startDate} ?disabled=${this.saving} @change=${(event: Event) => { this.startDate = (event.target as HTMLInputElement).value; this.refilter(); }}></label>
        <label>${this.copy.end}<input type="date" .value=${this.endDate} ?disabled=${this.saving} @change=${(event: Event) => { this.endDate = (event.target as HTMLInputElement).value; this.refilter(); }}></label>
        <label>${this.copy.sort}<select .value=${this.descending ? "newest" : "oldest"} ?disabled=${this.saving} @change=${(event: Event) => { this.descending = (event.target as HTMLSelectElement).value === "newest"; this.refilter(); }}>
          <option value="newest">${this.copy.newest}</option><option value="oldest">${this.copy.oldest}</option>
        </select></label>
      </div>
      ${this.renderSelection()}${this.renderEditor()}
      ${page && !page.total ? html`<p class="muted">${this.copy.noHistory}</p>` : nothing}
      ${repeat(page?.drives ?? [], (drive) => drive.id, (drive) => {
        const showOperation = !!drive.operation_id && !operations.has(drive.operation_id);
        if (drive.operation_id) operations.add(drive.operation_id);
        return this.renderDrive(drive, showOperation);
      })}
      ${page ? this.renderPagination(page.total, page.limit, page.offset, (offset) => { this.offset = offset; void this.refresh(); }) : nothing}
    </section>`;
  }

  private renderSuggestions() {
    const page = this.proposals;
    if (!page) return nothing;
    const hasSuggestions = page.free_count > 0 || page.stay_count > 0;
    const overnights = page.stays.filter((stay) => stay.possible_overnight).length;
    return html`<section aria-label=${this.copy.review}>
      ${page.period === "future" ? html`<p>${this.copy.future}</p>` :
        hasSuggestions ? html`<p>${page.free_count} ${page.free_count === 1 ? this.copy.driveOne : this.copy.drives} · ${this.distance(page.free_distance_m)} · ${page.stay_count} ${page.stay_count === 1 ? this.copy.stayOne : this.copy.stayCount}</p>
          ${overnights ? html`<p>${overnights} ${page.stay_count > page.limit ? this.copy.overnights : overnights === 1 ? this.copy.possibleOvernightOne : this.copy.possibleOvernights}</p>` : nothing}
          <button type="button" aria-expanded=${this.reviewing} @click=${() => { this.reviewing = !this.reviewing; this.requestUpdate(); }}>${this.copy.review}</button>` :
          html`<p>${page.period === "past" ? this.copy.pastEmpty : page.matching ? this.copy.noFurther : this.copy.currentEmpty}</p>
          ${page.matching > page.linked ? html`<p class="muted">${this.copy.elsewhere}</p>` : nothing}
          ${page.linked ? html`<p class="muted">${this.copy.accepted}</p>` : nothing}
          ${page.period === "past" && !page.matching ? html`<p class="muted">${page.gps_present ? this.copy.noDetected : this.copy.noGps}</p>` : nothing}`}
      ${!page.recording_active ? html`<p class="muted">${this.copy.recordingOff}</p>` : nothing}
      ${this.reviewing && hasSuggestions && page.period !== "future" ? html`
        ${this.renderSelection()}
        ${repeat(page.drives, (drive) => drive.id, (drive) => this.renderDrive(drive, false))}
        ${this.renderPagination(page.free_count, page.limit, page.drive_offset, (offset) => { this.offset = offset; void this.refresh(); })}
        ${page.stay_count ? html`<h4>${this.copy.stays}</h4>` : nothing}
        ${repeat(page.stays, (stay) => stay.id, (stay) => this.renderStay(stay))}
        ${this.renderPagination(page.stay_count, page.limit, page.stay_offset, (offset) => { this.stayOffset = offset; void this.refresh(); })}` : nothing}
    </section>`;
  }

  render() {
    return html`${this.mode === "history" ? this.renderHistory() : this.renderSuggestions()}
      ${this.loading ? html`<p class="muted" role="status">${this.copy.loading}</p>` : nothing}
      ${this.loadError || this.error ? html`<p class="error" role="alert">${this.error || this.copy.loadError}</p>` : nothing}`;
  }

  static styles = css`
    :host { display: block; min-width: 0; color: var(--primary-text-color); overflow-wrap: anywhere; }
    section, .form, .fields, .drive { display: grid; gap: 8px; min-width: 0; }
    p, h4 { margin: 4px 0; }
    .fields { grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); }
    label { display: grid; gap: 4px; min-width: 0; }
    input, select, textarea, button { box-sizing: border-box; min-height: 44px; max-width: 100%; font: inherit; }
    input, select, textarea { width: 100%; min-width: 0; padding: 8px; color: inherit; background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 8px; }
    button { padding: 8px 12px; border: 0; border-radius: 8px; cursor: pointer; color: var(--text-primary-color, white); background: var(--primary-color, #036999); }
    button:disabled { opacity: .6; cursor: default; }
    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid var(--primary-color, #036999); outline-offset: 2px; }
    .secondary { color: inherit; background: var(--secondary-background-color, #eee); }
    .actions, header { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-width: 0; }
    .drive { border: 1px solid var(--divider-color, #aaa); border-radius: 8px; padding: 10px; }
    .drive-check { display: inline-flex; align-items: center; min-height: 44px; cursor: pointer; }
    .drive-check input { width: 24px; max-width: 24px; margin: 0 5px 0 0; accent-color: var(--primary-color); }
    .operation, .editor { border-inline-start: 3px solid var(--divider-color, #aaa); padding: 8px; }
    .muted { color: var(--secondary-text-color); } .error { color: var(--error-color, #b00020); }
    ul { margin: 4px 0; padding-inline-start: 22px; }
  `;
}

defineOnce("camper-travel-journal-drive-management", DriveManagement);
