import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { User, UserPayload, UserRole } from '../models/user.model';

/**
 * Komunikimi me backend-in për entitetin User.
 * Komponentet NUK thërrasin HttpClient direkt — gjithmonë përmes service-it.
 */
@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/users`;

  getAll(roli?: UserRole): Observable<User[]> {
    const params = roli ? new HttpParams().set('roli', roli) : undefined;
    return this.http.get<User[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

  create(user: UserPayload): Observable<User> {
    return this.http.post<User>(this.baseUrl, user);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
