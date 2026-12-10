import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Event, EventCategory, EventFilter, EventPayload } from '../models/event.model';

/**
 * Komunikimi me backend-in për entitetin Event.
 * Komponentet NUK thërrasin HttpClient direkt — gjithmonë përmes service-it.
 */
@Injectable({ providedIn: 'root' })
export class EventService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/events`;

  getAll(filter: EventFilter = {}): Observable<Event[]> {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') params = params.set(key, String(value));
    });
    return this.http.get<Event[]>(this.baseUrl, { params });
  }

  getCategories(): Observable<EventCategory[]> {
    return this.http.get<EventCategory[]>(`${this.baseUrl}/kategorite`);
  }

  getById(id: number): Observable<Event> {
    return this.http.get<Event>(`${this.baseUrl}/${id}`);
  }

  create(event: EventPayload): Observable<Event> {
    return this.http.post<Event>(this.baseUrl, event);
  }

  update(id: number, event: Partial<EventPayload>): Observable<Event> {
    return this.http.put<Event>(`${this.baseUrl}/${id}`, event);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
