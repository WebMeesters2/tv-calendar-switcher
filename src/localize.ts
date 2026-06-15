export type TranslationKey =
  | "title_default"
  | "refresh"
  | "loading"
  | "loading_events"
  | "no_events_found"
  | "error"
  | "time_unknown"
  | "untitled_event"
  | "channel_hint"
  | "calendar"
  | "live"
  | "missing_event_data"
  | "switch"
  | "switch_request_sent"
  | "picker_description";

const translations = {
  en: {
    title_default: "TV Calendar",
    refresh: "Refresh",
    loading: "Loading...",
    loading_events: "Loading calendar events...",
    no_events_found: "No TV events found.",
    error: "Error",
    time_unknown: "Time unknown",
    untitled_event: "Untitled event",
    channel_hint: "Channel hint",
    calendar: "Calendar",
    live: "Live",
    missing_event_data: "Missing event data",
    switch: "Switch",
    switch_request_sent: "Switch request sent for {summary}.",
    picker_description: "Show TV calendar items and trigger the existing Home Assistant TV zap script.",
  },
  nl: {
    title_default: "TV Agenda",
    refresh: "Verversen",
    loading: "Laden...",
    loading_events: "Agenda-items laden...",
    no_events_found: "Geen tv-items gevonden.",
    error: "Fout",
    time_unknown: "Tijd onbekend",
    untitled_event: "Naamloos item",
    channel_hint: "Kanaalhint",
    calendar: "Agenda",
    live: "Live",
    missing_event_data: "Ontbrekende eventdata",
    switch: "Schakel",
    switch_request_sent: "Schakelverzoek verzonden voor {summary}.",
    picker_description: "Toon tv-agenda-items en start het bestaande Home Assistant tv-zapscript.",
  },
} as const;

export type Language = keyof typeof translations;

export function localize(
  language: string | undefined,
  key: TranslationKey,
  replacements: Record<string, string> = {},
): string {
  const selectedLanguage: Language =
    language && language in translations ? (language as Language) : "en";

  let text: string = translations[selectedLanguage][key] || translations.en[key];

  Object.entries(replacements).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, value);
  });

  return text;
}
