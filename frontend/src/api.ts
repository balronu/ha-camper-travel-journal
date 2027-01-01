export type Hass = { connection: {
  sendMessagePromise<T>(message: Record<string, unknown>): Promise<T>;
  subscribeMessage?<T>(callback: (event: T) => void, message: Record<string, unknown>): Promise<() => void>;
}; locale?: { language?: string } };
export type MapConfig = { provider: string; tile_url?: string | null; tile_attribution?: string | null };
export type Vehicle = { vehicle_id: string; name: string; title: string; map_config?: MapConfig };
export type Trip = { journal_completed_at?: string | null; route_start?: string; route_end?: string; id: string; title: string; description: string; destination: string; status: "planned" | "active" | "paused" | "completed"; started_at: string; ended_at?: string; start_date?: string | null; end_date?: string | null };
export type DriveCategory = "workshop" | "maintenance" | "supply" | "other";
export type DriveFilter = DriveCategory | "all" | "unassigned" | "trip" | "classified";
export type Drive = { id: string; started_at: string; ended_at?: string | null; duration_seconds?: number; distance_m: number; trip_id?: string | null; assignment_status?: "assigned" | "unassigned" | "classified"; source?: "gps" | "gpx" | "manual"; start_label?: string | null; end_label?: string | null; start_latitude?: number | null; start_longitude?: number | null; end_latitude?: number | null; end_longitude?: number | null;
  vehicle_id?: string; operation_id?: string | null; category?: DriveCategory | null; operation_title?: string | null; operation_note?: string | null; crosses_trip_boundary?: boolean; stop_suggestions?: StopSuggestion[]; stop_suggestion_count?: number;
};
export type Stop = { local_info?: string; id: string; trip_id?: string; name: string; description: string; address?: string; website_url?: string | null; occurred_at: string; arrived_at?: string | null; departed_at?: string | null; departure_estimated?: boolean | number; duration_seconds?: number; latitude?: number | null; longitude?: number | null; stop_type: string; place_type?: string; place_kind?: string | null; rating_overall?: number | null; large_rv_access?: number | null; space_maneuvering?: number | null; facilities?: number | null; surroundings?: number | null; review_text?: string | null; confirmed?: boolean };
export type StopSuggestion = { id: string; trip_id?: string | null; arrived_at: string; departed_at?: string | null; latitude: number; longitude: number; status: "pending" | "accepted" | "dismissed";
  drive_id?: string | null; display_departed_at?: string | null; departure_estimated?: boolean; duration_seconds?: number | null; possible_overnight?: boolean; overnight_gap?: boolean; place_label?: string; drive_started_at?: string | null; drive_end_label?: string | null; pause_available?: boolean;
};
export type DrivePage = { drives: Drive[]; total: number; limit: number; offset: number; time_zone: string;
  operations: Record<string, { drive_count: number; distance_m: number; started_at: string; ended_at: string }>;
};
export type TripSuggestions = { drives: Drive[]; stays: StopSuggestion[]; matching: number; linked: number;
  free_count: number; free_distance_m: number; stay_count: number; limit: number; drive_offset: number; stay_offset: number;
  period: "future" | "current" | "past"; gps_present: boolean; recording_active: boolean; time_zone: string;
};
export type StayReview = "disposal_stop" | "fuel_stop" | "destination" | "break_stop" | "place" | "overnight" | "pause" | "dismiss";
export type InterruptionPlaceCandidate = { id: string; name: string; place_type: string; stop_type: string; place_kind?: string | null; arrived_at?: string | null; departed_at?: string | null };
export type TripInterruption = { id: string; status: "unassigned" | "stop" | "overnight" | "pause" | "ignored"; previous_drive_id: string; next_drive_id: string; started_at: string; ended_at: string; duration_seconds: number; previous_end_point?: { recorded_at: string; latitude: number; longitude: number } | null; next_start_point?: { recorded_at: string; latitude: number; longitude: number } | null; existing_place_id?: string | null; existing_places?: InterruptionPlaceCandidate[] };
export type Expense = { place_id?: string | null; stay_id?: string | null; place_name?: string; id: string; trip_id?: string; category: string; amount_minor: number; currency: string; occurred_at: string; occurred_on?: string | null; occurred_time?: string | null; created_at?: string; note?: string | null; fuel_liters?: number | null; fuel_price_per_liter?: number | null; odometer_km?: number | null; tank_event_id?: string | null; trip_title?: string | null; services?: string[] };
export type TankEvent = { id: string; vehicle_id: string; occurred_at: string; odometer_km?: number | null; fuel_type: "diesel" | "adblue" | "other"; liters: number; price_per_liter?: number | null; amount_minor?: number | null; fill_level: "full" | "partial" | "unknown"; station?: string | null; note?: string | null; trip_id?: string | null; expense_id?: string | null; trip_title?: string | null };
export type ConsumptionInterval = { fuel_type: string; started_at: string; ended_at: string; liters: number; fuel_cost_minor?: number | null; distance_km?: number | null; distance_source: string; quality: "measured" | "estimated" | "incomplete" | "not_calculable"; combined_l_per_100km?: number | null; heater_liters?: number | null; driving_liters?: number | null; heater_quality: string; note: string; gps_diagnosis?: { found_drives: number; considered_drives: number; excluded_drives: Array<{ drive_id?: string; reason: string }>; gaps: string[]; stationary_or_unobserved_periods?: number } };
export type TankbookSnapshot = { events: TankEvent[]; consumption: { intervals: Record<string, ConsumptionInterval[]>; heating_disclaimer: string } };
export type Snapshot = { trips: Trip[]; drives: Drive[]; available_drives?: Drive[]; stops: Stop[]; stop_suggestions?: StopSuggestion[]; interruptions?: TripInterruption[]; expenses?: Expense[]; expense_summary?: { total_minor?: number; by_category?: Record<string, number>; currency?: string | null; mixed_currency?: boolean }; map_config?: MapConfig; drive_counts?: { total: number; unassigned: number } };
export type PdfReport = { content_type: "application/pdf"; filename: string; pdf_base64: string };
export type GPXPreview = { file_hash: string; warnings: string[]; duplicate_point_keys: string[]; conflicts: { duplicate_file: boolean; duplicate_points: number; overlapping_drives: number }; points: Array<{ key: string; recorded_at: string; latitude: number; longitude: number }>; drives: Array<{ key: string; started_at: string; ended_at: string; distance_m: number; duration_seconds: number; reason: string }> };
export type RoutePoint = { recorded_at: string; latitude: number; longitude: number; accuracy_m?: number | null; association_source: string };
export type RouteSegment = { drive_id: string; started_at: string; ended_at: string; source: string; points: RoutePoint[]; original_point_count: number; gaps: Array<{ from: string; to: string; seconds: number }>; association_sources: string[]; simplified: boolean; truncated: boolean };
export type RouteResponse = { vehicle_id: string; trip_id?: string; segments: RouteSegment[]; total_points: number; returned_points: number; truncated: boolean; bounds: { south: number; west: number; north: number; east: number } | null; simplify_tolerance_m: number; association_semantics: string };
export async function command<T>(hass: Hass, type: string, vehicleId: string, data: Record<string, unknown> = {}): Promise<T> { return hass.connection.sendMessagePromise<T>({ type, vehicle_id: vehicleId, ...data }); }
export const list = (hass: Hass, vehicleId: string, tripId?: string, includeDrivePool = true) =>
  command<Snapshot>(hass, "camper_travel_journal/list", vehicleId, {
    ...(tripId ? { trip_id: tripId } : {}), ...(includeDrivePool ? {} : { include_drive_pool: false }),
  });
export const subscribeDrives = (hass: Hass, vehicleId: string, callback: () => void) =>
  hass.connection.subscribeMessage?.(callback, { type: "camper_travel_journal/subscribe_drives", vehicle_id: vehicleId });
export const listDriveHistory = (hass: Hass, vehicleId: string, filters: Record<string, unknown>) =>
  command<DrivePage>(hass, "camper_travel_journal/drive_history", vehicleId, filters);
export const listTripSuggestions = (hass: Hass, vehicleId: string, tripId: string, driveOffset = 0, stayOffset = 0) =>
  command<TripSuggestions>(hass, "camper_travel_journal/trip_suggestions", vehicleId, {
    trip_id: tripId, drive_offset: driveOffset, stay_offset: stayOffset,
  });
export const assignSelectedDrives = (hass: Hass, vehicleId: string, tripId: string, ids: string[], transfer = false) =>
  command(hass, "camper_travel_journal/assign_selected_drives", vehicleId, {
    trip_id: tripId, drive_ids: ids, transfer_classified: transfer,
  });
export const createTripFromDrives = (hass: Hass, vehicleId: string, ids: string[], details: Record<string, string>) =>
  command<{ trip_id: string }>(hass, "camper_travel_journal/create_trip_from_drives", vehicleId, { ...details, drive_ids: ids });
export const saveDriveOperation = (hass: Hass, vehicleId: string, fields: { category: DriveCategory; title: string; note: string }, operationId: string, ids: string[]) =>
  operationId
    ? command(hass, "camper_travel_journal/update_drive_operation", vehicleId, { ...fields, operation_id: operationId })
    : command(hass, "camper_travel_journal/create_drive_operation", vehicleId, { ...fields, drive_ids: ids });
export const clearDriveOperation = (hass: Hass, vehicleId: string, operationId: string) =>
  command(hass, "camper_travel_journal/clear_drive_operation", vehicleId, { operation_id: operationId });
export const reviewTripStay = (hass: Hass, vehicleId: string, tripId: string, id: string, action: StayReview, name: string) =>
  command(hass, "camper_travel_journal/review_trip_stay", vehicleId, { trip_id: tripId, suggestion_id: id, action, name });
export const route = (hass: Hass, vehicleId: string, tripId?: string, driveIds?: string[], maxPoints = 5000) => command<RouteResponse>(hass, "camper_travel_journal/route", vehicleId, { trip_id: tripId, drive_ids: driveIds, max_points: maxPoints });
export const transition = (hass: Hass, vehicleId: string, tripId: string, status: Trip["status"]) => command(hass, "camper_travel_journal/transition_trip", vehicleId, { trip_id: tripId, status });
export const createTrip = (hass: Hass, vehicleId: string, title: string, startDate = "", endDate = "", destination = "", route_start = "", route_end = "") => command(hass, "camper_travel_journal/create_trip", vehicleId, { title, start_date: startDate || undefined, end_date: endDate || undefined, destination, route_start, route_end });
export const updateTrip = (hass: Hass, vehicleId: string, tripId: string, data: Record<string, unknown>) => command(hass, "camper_travel_journal/update_trip", vehicleId, { trip_id: tripId, ...data });
export const deleteTrip = (hass: Hass, vehicleId: string, tripId: string) => command(hass, "camper_travel_journal/delete_trip", vehicleId, { trip_id: tripId });
export const unlinkDrive = (hass: Hass, vehicleId: string, tripId: string, driveId: string) => command(hass, "camper_travel_journal/unlink_drive", vehicleId, { trip_id: tripId, drive_id: driveId });
export const linkDrives = (hass: Hass, vehicleId: string, tripId: string, driveIds: string[]) => command(hass, "camper_travel_journal/link_drives", vehicleId, { trip_id: tripId, drive_ids: driveIds });
export const createManualDrive = (hass: Hass, vehicleId: string, data: { occurred_at: string; start_location: string; end_location: string; distance_km: number; duration_minutes?: number; trip_id?: string }) => command(hass, "camper_travel_journal/create_manual_drive", vehicleId, data);
export const updateManualDrive = (hass: Hass, vehicleId: string, driveId: string, data: { occurred_at: string; start_location: string; end_location: string; distance_km: number; duration_minutes?: number }) => command(hass, "camper_travel_journal/update_manual_drive", vehicleId, { drive_id: driveId, ...data });
export const deleteManualDrive = (hass: Hass, vehicleId: string, driveId: string) => command(hass, "camper_travel_journal/delete_manual_drive", vehicleId, { drive_id: driveId });
export const deleteDrive = (hass: Hass, vehicleId: string, driveId: string) => command(hass, "camper_travel_journal/delete_drive", vehicleId, { drive_id: driveId });
export const createExpense = (hass: Hass, vehicleId: string, tripId: string, data: Record<string, unknown>) => command(hass, "camper_travel_journal/create_expense", vehicleId, { trip_id: tripId, ...data });
export const updateExpense = (hass: Hass, vehicleId: string, expenseId: string, data: Record<string, unknown>) => command(hass, "camper_travel_journal/update_expense", vehicleId, { expense_id: expenseId, ...data });
export const createStop = (hass: Hass, vehicleId: string, tripId: string, data: Record<string, unknown>) => command<{ stop_id: string }>(hass, "camper_travel_journal/create_stop", vehicleId, { trip_id: tripId, ...data });
export const updateStop = (hass: Hass, vehicleId: string, stopId: string, data: Record<string, unknown>) => command(hass, "camper_travel_journal/update_stop", vehicleId, { stop_id: stopId, ...data });
export const deleteStop = (hass: Hass, vehicleId: string, stopId: string) => command(hass, "camper_travel_journal/delete_stop", vehicleId, { stop_id: stopId });
export const assignInterruption = (hass: Hass, vehicleId: string, tripId: string, interruptionId: string, status: TripInterruption["status"], stopId?: string) => command(hass, "camper_travel_journal/assign_interruption", vehicleId, { trip_id: tripId, interruption_id: interruptionId, status, stop_id: stopId });
export const createStopFromInterruption = (hass: Hass, vehicleId: string, tripId: string, interruptionId: string, data: { name: string; place_type: string; overnight: boolean; address?: string; description?: string; website_url?: string }) => command<{ stop_id: string }>(hass, "camper_travel_journal/create_stop_from_interruption", vehicleId, { trip_id: tripId, interruption_id: interruptionId, ...data });
export const updateOvernight = (hass: Hass, vehicleId: string, placeId: string, data: Record<string, unknown>) => command(hass, "camper_travel_journal/update_overnight", vehicleId, { place_id: placeId, ...data });
export const updateRating = (hass: Hass, vehicleId: string, placeId: string, data: Record<string, unknown>) => command(hass, "camper_travel_journal/update_rating", vehicleId, { place_id: placeId, ...data });
export const deleteRating = (hass: Hass, vehicleId: string, placeId: string) => command(hass, "camper_travel_journal/delete_rating", vehicleId, { place_id: placeId });
export const generateStopSuggestions = (hass: Hass, vehicleId: string, tripId?: string) => command<{ suggestions: StopSuggestion[] }>(hass, "camper_travel_journal/generate_stop_suggestions", vehicleId, { trip_id: tripId, historical_only: true });
export const acceptStopSuggestion = (hass: Hass, vehicleId: string, suggestionId: string, tripId?: string, name?: string, placeType?: string) => command<{ stop_id: string }>(hass, "camper_travel_journal/accept_stop_suggestion", vehicleId, { suggestion_id: suggestionId, trip_id: tripId, name, place_type: placeType });
export const dismissStopSuggestion = (hass: Hass, vehicleId: string, suggestionId: string) => command(hass, "camper_travel_journal/dismiss_stop_suggestion", vehicleId, { suggestion_id: suggestionId });
export const deleteExpense = (hass: Hass, vehicleId: string, expenseId: string) => command(hass, "camper_travel_journal/delete_expense", vehicleId, { expense_id: expenseId });
export const exportPdf = (hass: Hass, vehicleId: string, tripId: string) => command<PdfReport>(hass, "camper_travel_journal/export_pdf", vehicleId, { trip_id: tripId });
export const listVehicles = async (hass: Hass): Promise<Vehicle[]> => {
  const result = await hass.connection.sendMessagePromise<{ vehicles?: Vehicle[] }>({ type: "camper_travel_journal/list_vehicles" });
  return result.vehicles ?? [];
};
export const analyzeGPX = (hass: Hass, vehicleId: string, content_base64: string) => command<GPXPreview>(hass, "camper_travel_journal/analyze_gpx", vehicleId, { content_base64 });
export const importGPX = (hass: Hass, vehicleId: string, content_base64: string, file_hash: string, drive_keys: string[], trip_id?: string) => command<{ points_imported: number; drives_imported: number }>(hass, "camper_travel_journal/import_gpx", vehicleId, { content_base64, file_hash, drive_keys, trip_id });
export const listTankbook = (hass: Hass, vehicleId: string) => command<TankbookSnapshot>(hass, "camper_travel_journal/list_tankbook", vehicleId);
export const listFuelExpenses = async (hass: Hass, vehicleId: string) => (await command<{ expenses: Expense[] }>(hass, "camper_travel_journal/list_fuel_expenses", vehicleId)).expenses;
export const createTankEvent = (hass: Hass, vehicleId: string, data: Record<string, unknown>) => command<{ event_id: string }>(hass, "camper_travel_journal/create_tank_event", vehicleId, data);
export const updateTankEvent = (hass: Hass, vehicleId: string, eventId: string, data: Record<string, unknown>) => command<{ success: boolean }>(hass, "camper_travel_journal/update_tank_event", vehicleId, { event_id: eventId, ...data });
export const deleteTankEvent = (hass: Hass, vehicleId: string, eventId: string) => command<{ success: boolean }>(hass, "camper_travel_journal/delete_tank_event", vehicleId, { event_id: eventId });
export const unlinkTankEvent = (hass: Hass, vehicleId: string, eventId: string) => command<{ success: boolean }>(hass, "camper_travel_journal/unlink_tank_event", vehicleId, { event_id: eventId, confirmed: true });
