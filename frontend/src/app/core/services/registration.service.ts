import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Registration, RegistrationPayload } from '../models/registration.model';

/**
 * Komunikimi me backend-in për entitetin Registration.
 * Komponentet NUK thërrasin HttpClient direkt — gjithmonë përmes service-it.
 */
@Injectable({ providedIn: 'root' })
export class RegistrationService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/registrations`;

  getAll(filter: { userId?: number; eventId?: number } = {}): Observable<Registration[]> {
    let params = new HttpParams();
    if (filter.userId) params = params.set('userId', filter.userId);
    if (filter.eventId) params = params.set('eventId', filter.eventId);
    return this.http.get<Registration[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<Registration> {
    return this.http.get<Registration>(`${this.baseUrl}/${id}`);
  }

  create(payload: RegistrationPayload): Observable<Registration> {
    return this.http.post<Registration>(this.baseUrl, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
