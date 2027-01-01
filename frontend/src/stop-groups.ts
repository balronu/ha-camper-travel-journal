import { css, html } from "lit";
import { repeat } from "lit/directives/repeat.js";
import type { Hass, Stop } from "./api";
import { formatDateTime } from "./i18n";

const kinds = ["break", "overnight", "destination", "fuel", "disposal", "other"] as const;
type Kind = typeof kinds[number];
const titles = {
  de: ["Pausenstopps", "Zwischenübernachtungen", "Reiseziele", "Tankstopps", "Entsorgungsstopps", "Weitere Stopps"],
  en: ["Breaks", "Overnight stays", "Destinations", "Fuel stops", "Waste disposal stops", "Other stops"]
};
const overnight = new Set(["campsite", "rv_site", "wild_camp", "overnight"]);

function groupOf(stop: Stop): Kind {
  const type = stop.place_kind || stop.place_type || stop.stop_type;
  if (overnight.has(type)) return "overnight";
  if (type === "destination") return "destination";
  if (type === "disposal_stop") return "disposal";
  if (type === "fuel_stop") return "fuel";
  if (type === "break_stop" || type === "pause") return "break";
  return "other";
}

function arrival(stop: Stop) {
  const time = Date.parse(stop.arrived_at || stop.occurred_at);
  return Number.isFinite(time) ? time : Infinity;
}

export function groupStops(stops: Stop[], hass?: Hass) {
  const labels = titles[hass?.locale?.language?.startsWith("de") ? "de" : "en"];
  const groups = kinds.map((kind, i) => ({ kind, title: labels[i], items: [] as Stop[] }));
  for (const stop of stops) {
    if (stop.confirmed !== false) groups[kinds.indexOf(groupOf(stop))].items.push(stop);
  }
  for (const group of groups) {
    group.items.sort((a,b) => arrival(a) - arrival(b) || a.id.localeCompare(b.id));
  }
  return groups.filter((group, i) => i < 3 || group.items.length);
}

export function stopOverview(stops: Stop[], hass?: Hass) {
  return html`<div class="stop-overview">
    ${repeat(groupStops(stops, hass), group => group.kind, group => html`
      <details open data-kind=${group.kind}>
        <summary><strong>${group.title}</strong><span>${group.items.length}</span></summary>
        ${group.items.length ? html`<ol>${group.items.map((stop, i) => html`
          <li><span class="stop-index">${i+1}</span><div>
            <b>${stop.name === "GPS-Stopp" && stop.address ? stop.address.split(",")[0] : stop.name}</b>
            <time datetime=${stop.arrived_at || stop.occurred_at}>${formatDateTime(stop.arrived_at || stop.occurred_at, hass)}</time>
          </div></li>`)}</ol>` : ""}
      </details>`)}
  </div>`;
}

export const stopStyles = css`
  .stop-overview { display:grid; gap:8px; margin-block:12px; min-width:0 }
  .stop-overview details { border:1px solid var(--divider-color,#8884); border-radius:10px; min-width:0; padding:0 12px }
  .stop-overview summary { cursor:pointer; padding:12px 0; overflow-wrap:anywhere; line-height:1.35 }
  .stop-overview summary span { float:right; margin-inline-start:6px; font-variant-numeric:tabular-nums }
  .stop-overview ol { padding:0; margin:0; list-style:none }
  .stop-overview li { display:flex; gap:10px; align-items:center; padding:9px 0; border-top:1px solid var(--divider-color,#8884) }
  .stop-overview li div { flex:1; min-width:0; overflow-wrap:anywhere; display:flex; flex-wrap:wrap; gap:3px 12px; align-items:baseline; justify-content:space-between }
  .stop-overview b { font-weight:500 }
  .stop-overview time { font-size:.86em; color:var(--secondary-text-color) }
  .stop-index { display:grid; place-items:center; min-width:1.8em; min-height:1.8em; border-radius:50%; font-weight:600; background:var(--secondary-background-color,#8882) }
`;
