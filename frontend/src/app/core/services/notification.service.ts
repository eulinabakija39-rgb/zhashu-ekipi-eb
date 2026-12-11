import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';

export interface Njoftim {
  id: number;
  mesazhi: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private http = inject(HttpClient);

  getByUser(userId: number) {
    return this.http.get<Njoftim[]>(`${environment.apiUrl}/notifications/${userId}`);
  }
}