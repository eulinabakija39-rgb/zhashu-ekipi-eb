export type EventCategory = 'Konferencë' | 'Workshop' | 'Studentore' | 'Sportive' | 'Kulturore';

export interface Event {
  id: number;
  titulli: string;
  pershkrimi: string;
  kategoria: EventCategory;
  /** Formati 'YYYY-MM-DD' */
  data: string;
  /** Formati 'HH:mm' */
  ora: string;
  vendndodhja: string;
  kapaciteti: number;
  organizatorId: number;
  /** Llogariten nga backend-i */
  regjistruar: number;
  vendeTeLira: number;
}

/** Të dhënat që dërgohen për krijim / përditësim */
export type EventPayload = Omit<Event, 'id' | 'regjistruar' | 'vendeTeLira'>;

export interface EventFilter {
  q?: string;
  kategoria?: EventCategory | null;
  organizatorId?: number;
}
