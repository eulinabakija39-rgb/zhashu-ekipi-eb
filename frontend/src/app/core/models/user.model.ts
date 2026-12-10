export type UserRole = 'student' | 'organizator';

export interface User {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: UserRole;
  fakulteti: string;
}

/** Të dhënat që dërgohen për krijimin e një përdoruesi */
export type UserPayload = Omit<User, 'id'>;
