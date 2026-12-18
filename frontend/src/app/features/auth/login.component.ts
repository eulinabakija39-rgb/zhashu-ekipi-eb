import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="login-wrap">
      <form class="login-card" (ngSubmit)="submit()">
        <h1>Kyçu</h1>
        <p class="sub">Hyr ne llogarine tende UniEvents</p>

        <label for="email">Email</label>
        <input id="email" name="email" type="email" [(ngModel)]="email" required />

        <label for="password">Fjalëkalimi</label>
        <input id="password" name="password" type="password" [(ngModel)]="password" required />

        @if (error()) {
          <div class="error">{{ error() }}</div>
        }

        <button type="submit" [disabled]="loading()">
          {{ loading() ? 'Duke u kycur...' : 'Kycu' }}
        </button>
      </form>
    </div>
  `,
  styles: [
    `
     .login-wrap { display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 1rem; background: #f5f6fa; }
      .login-card { width: 100%; max-width: 380px; background: #fff; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 24px rgba(0,0,0,.08); display: flex; flex-direction: column; gap: .5rem; }
      h1 { margin: 0; }
      .sub { margin: 0 0 1rem; color: #6b7280; }
      label { font-weight: 600; font-size: .9rem; }
      input { padding: .7rem .8rem; border: 1px solid #d1d5db; border-radius: 8px; font-size: 1rem; }
      input:focus { outline: 2px solid #4f46e5; border-color: transparent; }
      button { margin-top: 1rem; padding: .8rem; border: 0; border-radius: 8px; background: #4f46e5; color: #fff; font-size: 1rem; font-weight: 600; cursor: pointer; }
      button:disabled { opacity: .6; cursor: default; }
      .error { color: #dc2626; font-size: .9rem; }
    `,
  ],
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = signal(false);
  error = signal('');

  submit(): void {
    this.error.set('');
    this.loading.set(true);
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/home']);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Email ose fjalekalim i gabuar');
      },
    });
  }
}