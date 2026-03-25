// Privacy-first analytics — no third-party trackers
// Replace console.log body with Plausible/Umami calls when ready

type EventProperties = Record<string, unknown>;

export function trackEvent(event: string, properties: EventProperties = {}): void {
  if (import.meta.env.DEV) {
    console.log(`[Analytics] ${event}`, properties);
  }
  // Future: window.plausible?.(event, { props: properties });
}

export const analytics = {
  roomClicked: (roomId: string, personName: string | undefined, year: number) =>
    trackEvent('room_clicked', { roomId, personName, year }),

  periodChanged: (year: number) =>
    trackEvent('period_changed', { year }),

  chatStarted: (personName: string) =>
    trackEvent('chat_started', { personName }),

  chatMessageSent: (personName: string, messageIndex: number) =>
    trackEvent('chat_message_sent', { personName, messageIndex }),

  personCardOpened: (personName: string) =>
    trackEvent('person_card_opened', { personName }),

  searchPerformed: (query: string) =>
    trackEvent('search_performed', { query }),
};
