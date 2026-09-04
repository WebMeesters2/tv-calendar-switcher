import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import { localize } from "./localize.js";
import type { TranslationKey } from "./localize.js";

interface TvCalendarSwitcherConfig {
  title?: string;
  calendars: string[];
  script?: string;
  days?: number;
  show_calendar_name?: boolean;
  live_first?: boolean;
  highlight_live?: boolean;
  live_color?: string;
  empty_text?: string;
  channel_icons_url?: string;
  channel_icons?: Record<string, string>;
  max_height?: string;
  language?: "en" | "nl";
}

interface CalendarEventLike {
  start?: CalendarDateLike | string;
  end?: CalendarDateLike | string;
  summary?: unknown;
  title?: unknown;
  location?: unknown;
  description?: unknown;
}

interface CalendarDateLike {
  date?: unknown;
  dateTime?: unknown;
}

interface TvCalendarEntry {
  id: string;
  calendarEntity: string;
  calendarName: string;
  summary: string;
  location: string;
  description: string;
  start: string;
  end: string;
  isLive: boolean;
  isSwitchable: boolean;
}

interface HassEntity {
  state: string;
  attributes: Record<string, unknown>;
}

type HassLike = {
  states: Record<string, HassEntity | undefined>;
  callService: (...args: unknown[]) => Promise<unknown>;
};

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview: boolean;
    }>;
  }
}

class TvCalendarSwitcherCard extends LitElement {
  @property({ attribute: false }) public config?: TvCalendarSwitcherConfig;

  private _hass?: HassLike;
  private cachedAliasMap: Record<string, string[]> = {};
  private lastScrolledEntryId = "";
  private showDebugLocation = false;

  @state() private entries: TvCalendarEntry[] = [];
  @state() private loading = false;
  @state() private errorMessage = "";
  @state() private lastActionMessage = "";
  @state() private externalChannelIcons: Record<string, string> = {};

  static styles = css`
    .card-content {
      padding: 16px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }

    h2 {
      margin: 0;
      font-size: 1.15rem;
    }

    button {
      cursor: pointer;
      font: inherit;
    }

    .refresh {
      white-space: nowrap;
    }

    .status {
      margin: 0 0 12px;
      font-size: 0.9rem;
    }

    .status.error {
      color: var(--error-color);
    }

    .status.success {
      color: var(--accent-color);
    }

    .entries-region {
      min-height: 0;
    }

    .day-group + .day-group {
      margin-top: 18px;
    }

    .day-title {
      margin: 0 0 8px;
      color: var(--accent-color);
      font-size: 0.9rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .entry-list {
      display: grid;
      gap: 10px;
    }

    .entry {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 12px;
      align-items: center;
      padding: 12px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      scroll-margin-block: 96px;
    }

    .entry.live {
      border-color: var(--tv-calendar-live-color, var(--accent-color));
      background: color-mix(
        in srgb,
        var(--tv-calendar-live-color, var(--accent-color)) 8%,
        var(--ha-card-background, var(--card-background-color, #fff))
      );
      box-shadow: 0 0 0 1px
        color-mix(
          in srgb,
          var(--tv-calendar-live-color, var(--accent-color)) 35%,
          transparent
        );
    }

    .entry.live .summary {
      color: var(--tv-calendar-live-color, var(--accent-color));
    }

    .entry.past {
      opacity: 0.62;
    }

    .entry.disabled {
      opacity: 0.7;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .channel-icon {
      width: 28px;
      height: 28px;
      object-fit: contain;
      flex: 0 0 auto;
    }

    .summary {
      margin: 0;
      font-weight: 700;
      overflow-wrap: anywhere;
    }

    .meta {
      margin-top: 4px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      overflow-wrap: anywhere;
    }

    .badges {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-top: 8px;
    }

    .badge {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      background: color-mix(in srgb, var(--secondary-text-color) 15%, transparent);
    }

    .badge.live {
      background: color-mix(in srgb, var(--accent-color) 18%, transparent);
      color: var(--accent-color);
    }

    .action[disabled] {
      cursor: default;
      opacity: 0.6;
    }

    @media (max-width: 480px) {
      .entry {
        grid-template-columns: 1fr;
      }

      .action {
        width: 100%;
      }
    }
  `;

  protected updated() {
    this.scrollToCurrentTime();
  }

  setConfig(config: TvCalendarSwitcherConfig) {
    if (!Array.isArray(config.calendars) || config.calendars.length === 0) {
      throw new Error("tv-calendar-switcher requires at least one calendar entity in calendars.");
    }

    this.config = {
      script: "tv_zap_from_calendar_event",
      days: 1,
      show_calendar_name: true,
      live_first: false,
      highlight_live: true,
      ...config,
    };

    this.cachedAliasMap = {};
    this.lastScrolledEntryId = "";
    void this.loadExternalChannelIcons();

    if (this._hass) {
      void this.loadEntries();
    }
  }

  set hass(hass: HassLike) {
    const showDebugLocation = hass.states["input_boolean.debugflag"]?.state === "on";
    const debugVisibilityChanged = showDebugLocation !== this.showDebugLocation;

    this._hass = hass;
    this.showDebugLocation = showDebugLocation;

    if (debugVisibilityChanged) {
      this.requestUpdate();
    }

    if (!this.entries.length && this.config) {
      void this.loadEntries();
    }
  }

  getCardSize() {
    return Math.max(3, this.entries.length || 3);
  }

  render() {
    if (!this.config || !this._hass) {
      return html``;
    }

    return html`
      <ha-card style=${this.getCardStyle()}>
        <div class="card-content">
          <div class="header">
            <h2>${this.config.title || this.t("title_default")}</h2>
            <button class="refresh" ?disabled=${this.loading} @click=${() => this.loadEntries()}>
              ${this.loading ? this.t("loading") : this.t("refresh")}
            </button>
          </div>

          ${this.errorMessage
            ? html`<p class="status error">${this.t("error")}: ${this.errorMessage}</p>`
            : html``}
          ${this.lastActionMessage
            ? html`<p class="status success">${this.lastActionMessage}</p>`
            : html``}

          ${this.loading && this.entries.length === 0
            ? html`<p class="status">${this.t("loading_events")}</p>`
            : html``}

          <div class="entries-region" style=${this.getEntriesRegionStyle()}>
            ${!this.loading && this.entries.length === 0
              ? html`<p class="status">${this.config.empty_text || this.t("no_events_found")}</p>`
              : this.renderGroupedEntries()}
          </div>
        </div>
      </ha-card>
    `;
  }

  private t(key: TranslationKey, replacements: Record<string, string> = {}) {
    return localize(this.config?.language, key, replacements);
  }

  private getEntriesRegionStyle() {
    const maxHeight = this.config?.max_height?.trim();

    if (!maxHeight) {
      return "";
    }

    return `max-height: ${maxHeight}; overflow-y: auto; padding-inline-end: 4px;`;
  }

  private getCardStyle() {
    const liveColor = this.config?.live_color?.trim();

    return liveColor ? `--tv-calendar-live-color: ${liveColor};` : "";
  }

  private renderGroupedEntries() {
    return Object.entries(this.groupEntriesByDay()).map(([day, entries]) => html`
      <section class="day-group">
        <h3 class="day-title">${day}</h3>
        <div class="entry-list">
          ${entries.map((entry) => this.renderEntry(entry))}
        </div>
      </section>
    `);
  }

  private renderEntry(entry: TvCalendarEntry) {
    const highlightLive = this.config?.highlight_live !== false;
    const icon = this.getEventIcon(entry);
    const isPast = this.isPast(entry);
    const isScrollTarget = this.getScrollTargetId() === entry.id;

    return html`
      <article
        class="entry ${entry.isSwitchable ? "" : "disabled"} ${highlightLive && entry.isLive ? "live" : ""} ${isPast ? "past" : ""}"
        data-scroll-target=${isScrollTarget ? "true" : "false"}
        title=${entry.description}
      >
        <div>
          <div class="title-row">
            ${icon ? html`<img class="channel-icon" src=${icon} alt="" />` : html``}
            <p class="summary">${entry.summary || this.t("untitled_event")}</p>
          </div>
          <div class="meta">${this.formatTimeRange(entry.start, entry.end)}</div>
          ${this.showDebugLocation && entry.location
            ? html`<div class="meta">${this.t("channel_hint")}: ${entry.location}</div>`
            : html``}
          ${this.config?.show_calendar_name !== false
            ? html`<div class="meta">${this.t("calendar")}: ${entry.calendarName}</div>`
            : html``}
          <div class="badges">
            ${entry.isLive ? html`<span class="badge live">${this.t("live")}</span>` : html``}
            ${entry.isSwitchable ? html`` : html`<span class="badge">${this.t("missing_event_data")}</span>`}
          </div>
        </div>

        <button
          class="action"
          ?disabled=${!entry.isSwitchable}
          @click=${() => this.switchToEntry(entry)}
        >
          ${this.t("switch")}
        </button>
      </article>
    `;
  }

  private async loadEntries() {
    if (!this.config || !this._hass || this.loading) {
      return;
    }

    this.loading = true;
    this.errorMessage = "";
    this.lastActionMessage = "";
    this.lastScrolledEntryId = "";

    try {
      const results = await Promise.all(
        this.config.calendars.map((calendarEntity) => this.loadCalendarEntries(calendarEntity)),
      );

      this.entries = this.sortEntries(this.dedupeEntries(results.flat()));
    } catch (error) {
      console.error("tv-calendar-switcher: failed to load entries", error);
      this.entries = [];
      this.errorMessage = error instanceof Error ? error.message : "Failed to load calendar events.";
    } finally {
      this.loading = false;
    }
  }

  private async loadCalendarEntries(calendarEntity: string): Promise<TvCalendarEntry[]> {
    const hass = this._hass;

    if (!hass) {
      return [];
    }

    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(end.getDate() + Math.max(1, this.config?.days || 1));

    const response = await hass.callService(
      "calendar",
      "get_events",
      {
        start_date_time: start.toISOString(),
        end_date_time: end.toISOString(),
      },
      {
        entity_id: calendarEntity,
      },
      false,
      true,
    );

    const rawEntries = this.extractCalendarEvents(response, calendarEntity);
    return rawEntries.map((event) => this.normalizeEntry(calendarEntity, event));
  }

  private extractCalendarEvents(response: unknown, calendarEntity: string): CalendarEventLike[] {
    const payload = this.getResponsePayload(response);

    if (Array.isArray(payload)) {
      return payload as CalendarEventLike[];
    }

    if (!this.isRecord(payload)) {
      return [];
    }

    if (Array.isArray(payload.events)) {
      return payload.events as CalendarEventLike[];
    }

    const calendarPayload = payload[calendarEntity];
    if (this.isRecord(calendarPayload) && Array.isArray(calendarPayload.events)) {
      return calendarPayload.events as CalendarEventLike[];
    }

    return [];
  }

  private normalizeEntry(calendarEntity: string, event: CalendarEventLike): TvCalendarEntry {
    const start = this.extractCalendarDate(event.start);
    const end = this.extractCalendarDate(event.end);
    const summary = this.asString(event.summary || event.title);
    const location = this.asString(event.location);
    const description = this.asString(event.description);

    return {
      id: [calendarEntity, start, end, summary].join("|"),
      calendarEntity,
      calendarName: this.getCalendarName(calendarEntity),
      summary,
      location,
      description,
      start,
      end,
      isLive: this.isLiveNow(start, end),
      isSwitchable: summary.length > 0 && start.length > 0 && end.length > 0,
    };
  }

  private async switchToEntry(entry: TvCalendarEntry) {
    const hass = this._hass;
    const script = this.config?.script || "tv_zap_from_calendar_event";

    if (!hass) {
      return;
    }

    this.lastActionMessage = "";
    this.errorMessage = "";

    try {
      await hass.callService("script", script, {
        summary: entry.summary,
        start: entry.start,
        end: entry.end,
        location: entry.location,
      });

      this.lastActionMessage = this.t("switch_request_sent", { summary: entry.summary });
    } catch (error) {
      console.error("tv-calendar-switcher: failed to call switch script", error);
      this.errorMessage = error instanceof Error ? error.message : "Failed to trigger TV switch script.";
    }
  }

  private getEventIcon(entry: TvCalendarEntry): string {
    const channel = this.getEventChannel(entry);

    if (!channel) {
      return "";
    }

    const icons = {
      ...this.externalChannelIcons,
      ...(this.config?.channel_icons || {}),
    };

    for (const alias of this.getChannelAliases(channel)) {
      if (icons[alias]) {
        return icons[alias];
      }
    }

    return "";
  }

  private getEventChannel(entry: TvCalendarEntry): string {
    if (entry.location) {
      return entry.location.trim();
    }

    if (entry.summary.includes("|")) {
      return entry.summary.split("|", 1)[0]?.trim() || "";
    }

    return "";
  }

  private async loadExternalChannelIcons() {
    const url = this.config?.channel_icons_url;

    if (!url) {
      this.externalChannelIcons = {};
      return;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while loading ${url}`);
      }

      const icons = await response.json();

      if (!this.isRecord(icons)) {
        throw new Error("Channel icons JSON is not an object");
      }

      const expanded: Record<string, string> = {};

      Object.entries(icons).forEach(([name, icon]) => {
        if (typeof icon !== "string") {
          return;
        }

        for (const alias of this.getChannelAliases(name)) {
          expanded[alias] = icon;
        }
      });

      this.externalChannelIcons = expanded;
    } catch (error) {
      console.error("tv-calendar-switcher: failed to load channel icons", error);
      this.externalChannelIcons = {};
    }
  }

  private getChannelAliases(channel: string): string[] {
    const cacheKey = channel.trim();

    if (this.cachedAliasMap[cacheKey]) {
      return this.cachedAliasMap[cacheKey];
    }

    const original = channel.trim();
    const normalized = this.normalizeChannelName(original);
    const compact = normalized.replace(/\s+/g, "");
    const spacedNumber = normalized.replace(/^([A-Z]+)([0-9]+)$/u, "$1 $2");

    const aliases = [...new Set([original, normalized, compact, spacedNumber])].filter(Boolean);
    this.cachedAliasMap[cacheKey] = aliases;
    return aliases;
  }

  private normalizeChannelName(channel: string): string {
    return channel.replace(/\s+/g, " ").trim().toUpperCase();
  }

  private dedupeEntries(entries: TvCalendarEntry[]) {
    const preferredEntries = new Map<string, TvCalendarEntry>();

    entries.forEach((entry) => {
      const key = this.getDuplicateKey(entry);
      const existing = preferredEntries.get(key);

      if (!existing || this.shouldReplaceDuplicate(existing, entry)) {
        preferredEntries.set(key, entry);
      }
    });

    return [...preferredEntries.values()];
  }

  private getDuplicateKey(entry: TvCalendarEntry) {
    return [
      entry.start,
      entry.end,
      entry.summary.replace(/\s+/g, " ").trim().toUpperCase(),
    ].join("|");
  }

  private shouldReplaceDuplicate(existing: TvCalendarEntry, candidate: TvCalendarEntry) {
    if (candidate.isLive !== existing.isLive) {
      return candidate.isLive;
    }

    return this.isPreCalendar(existing.calendarEntity) && !this.isPreCalendar(candidate.calendarEntity);
  }

  private isPreCalendar(calendarEntity: string) {
    return calendarEntity.toLowerCase().includes("pre");
  }

  private sortEntries(entries: TvCalendarEntry[]) {
    return [...entries].sort((left, right) => {
      return new Date(left.start).getTime() - new Date(right.start).getTime();
    });
  }

  private groupEntriesByDay() {
    return this.entries.reduce<Record<string, TvCalendarEntry[]>>((groups, entry) => {
      const day = this.formatDay(entry.start);
      if (!groups[day]) {
        groups[day] = [];
      }
      groups[day].push(entry);
      return groups;
    }, {});
  }

  private scrollToCurrentTime() {
    if (!this.entries.length || this.loading) {
      return;
    }

    const targetId = this.getScrollTargetId();

    if (!targetId || targetId === this.lastScrolledEntryId) {
      return;
    }

    const target = this.renderRoot.querySelector<HTMLElement>('[data-scroll-target="true"]');

    if (!target) {
      return;
    }

    this.lastScrolledEntryId = targetId;
    target.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  private getScrollTargetId(): string {
    const firstLive = this.entries.find((entry) => entry.isLive);

    if (firstLive) {
      return firstLive.id;
    }

    const nowMs = Date.now();
    const firstUpcoming = this.entries.find((entry) => {
      const startMs = Date.parse(entry.start);
      return Number.isFinite(startMs) && startMs >= nowMs;
    });

    if (firstUpcoming) {
      return firstUpcoming.id;
    }

    return this.entries[this.entries.length - 1]?.id || "";
  }

  private isPast(entry: TvCalendarEntry): boolean {
    if (entry.isLive) {
      return false;
    }

    const endMs = Date.parse(entry.end);

    if (!Number.isFinite(endMs)) {
      return false;
    }

    return endMs < Date.now();
  }

  private getCalendarName(calendarEntity: string) {
    const friendlyName = this._hass?.states[calendarEntity]?.attributes.friendly_name;
    return this.asString(friendlyName) || calendarEntity;
  }

  private formatDay(value: string) {
    if (!value) {
      return "Unknown day";
    }

    return new Date(value).toLocaleDateString(undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }

  private formatTimeRange(start: string, end: string) {
    if (!start || !end) {
      return this.t("time_unknown");
    }

    const startDate = new Date(start);
    const endDate = new Date(end);
    const sameDay = startDate.toDateString() === endDate.toDateString();

    const startLabel = startDate.toLocaleString(undefined, {
      weekday: sameDay ? undefined : "short",
      hour: "2-digit",
      minute: "2-digit",
    });
    const endLabel = endDate.toLocaleString(undefined, {
      weekday: sameDay ? undefined : "short",
      hour: "2-digit",
      minute: "2-digit",
    });

    return `${startLabel} - ${endLabel}`;
  }

  private isLiveNow(start: string, end: string) {
    const startMs = Date.parse(start);
    const endMs = Date.parse(end);

    if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
      return false;
    }

    const nowMs = Date.now();
    return startMs <= nowMs && nowMs <= endMs;
  }

  private extractCalendarDate(value: CalendarDateLike | string | undefined) {
    if (typeof value === "string") {
      return value;
    }

    if (this.isRecord(value)) {
      return this.asString(value.dateTime || value.date);
    }

    return "";
  }

  private getResponsePayload(response: unknown): unknown {
    if (this.isRecord(response) && "response" in response) {
      return response.response;
    }

    return response;
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  private asString(value: unknown): string {
    return typeof value === "string" ? value : "";
  }
}

window.customCards = window.customCards || [];

if (!window.customCards.some((card) => card.type === "tv-calendar-switcher")) {
  window.customCards.push({
    type: "tv-calendar-switcher",
    name: "TV Calendar Switcher",
    description: "Show TV calendar items and trigger the existing Home Assistant TV zap script.",
    preview: true,
  });
}

if (!customElements.get("tv-calendar-switcher")) {
  customElements.define("tv-calendar-switcher", TvCalendarSwitcherCard);
}

