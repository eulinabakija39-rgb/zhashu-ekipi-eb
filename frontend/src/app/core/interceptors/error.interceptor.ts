import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { catchError, throwError } from 'rxjs';

/**
 * Kap çdo gabim HTTP dhe e shfaq si Toast (PrimeNG).
 * Kështu komponentet nuk kanë nevojë të trajtojnë mesazhet e gabimeve vetë.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const messages = inject(MessageService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const detail =
        err.status === 0 ? 'Serveri nuk është i arritshëm. A është nisur backend-i?' : err.error?.message ?? err.message;
      messages.add({ severity: 'error', summary: 'Gabim', detail, life: 5000 });
      return throwError(() => err);
    })
  );
};
