import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface EventItem {
  id: number;
  titulli: string;
  pershkrimi?: string;
  kategoria: string;
  data: string;
  ora: string;
  vendndodhja: string;
  kapaciteti: number;
}

export interface Participant {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
}

export interface Registration {
  id: number;
  userId: number;
  eventId: number;
  dataRegjistrimit: string;
  statusi: string;
  event?: EventItem;
  user?: Participant;
}

@Injectable({ providedIn: 'root' })
export class RegistrationsApiService {
  private http = inject(HttpClient);
  private base = '/api';

  events() {
    return this.http.get<EventItem[]>(`${this.base}/events`);
  }

  mine(userId: number) {
    const params = new HttpParams().set('userId', userId);
    return this.http.get<Registration[]>(`${this.base}/registrations`, { params });
  }

  forEvent(eventId: number) {
    const params = new HttpParams().set('eventId', eventId);
    return this.http.get<Registration[]>(`${this.base}/registrations`, { params });
  }

  cancel(registrationId: number) {
    return this.http.delete<void>(`${this.base}/registrations/${registrationId}`);
  }

    register(eventId: number, userId?: number) {
    return this.http.post<Registration>(`${this.base}/registrations`, { eventId, userId });
  }
}