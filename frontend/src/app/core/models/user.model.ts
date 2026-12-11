export type UserRole = 'student' | 'organizator';

export interface User {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: UserRole;
  fakulteti: string;
}

export type UserPayload = Omit<User, 'id'>;
