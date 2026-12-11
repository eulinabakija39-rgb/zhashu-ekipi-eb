export type EventCategory = 'Konferencë' | 'Workshop' | 'Studentore' | 'Sportive' | 'Kulturore';

export interface Event {
  id: number;
  titulli: string;
  pershkrimi: string;
  kategoria: EventCategory;
  data: string;
  ora: string;
  vendndodhja: string;
  kapaciteti: number;
  organizatorId: number;
  regjistruar: number;
  vendeTeLira: number;
}

export type EventPayload = Omit<Event, 'id' | 'regjistruar' | 'vendeTeLira'>;

export interface EventFilter {
  q?: string;
  kategoria?: EventCategory | null;
  organizatorId?: number;
}
