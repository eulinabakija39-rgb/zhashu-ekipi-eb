import { Event } from './event.model';
import { User } from './user.model';

export type RegistrationStatus = 'konfirmuar' | 'anuluar';

export interface Registration {
  id: number;
  userId: number;
  eventId: number;
  /** ISO string */
  dataRegjistrimit: string;
  statusi: RegistrationStatus;
  /** Backend-i i kthen të "zgjeruara" për lehtësi në UI */
  event?: Event;
  user?: User;
}

export interface RegistrationPayload {
  userId: number;
  eventId: number;
}
