import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Iuser } from '../interfaces/models/user.model.interface';
import { share } from 'rxjs';
import { Router } from '@angular/router';

export interface Session {
  accessToken: string;
  refreshToken: string;
  user: Iuser;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {
  http = inject(HttpClient);
  router = inject(Router);

  session?: Session;

  constructor() {
    const savedSession = localStorage.getItem('session');
    if (savedSession) {
      try {
        this.session = JSON.parse(savedSession);
      } catch {
        localStorage.removeItem('session');
      }
    }
  }

  login({ email, password }: { email: string; password: string }) {
    const ob = this.http
      .post<Session>(environment.BACKEND_API_URL + '/api/auth/login', { email, password })
      .pipe(share());

    ob.subscribe({
      next: (r) => {
        console.log('Réponse login reçue :', r); // 👈 Vérifie dans la console que accessToken est bien présent
        this.session = r;
        localStorage.setItem('session', JSON.stringify(r));
        this.router.navigate(['/']);
      },
      error: (e) => {
        console.error('Login failed', e);
      }
    });

    return ob;
  }

  logout() {
    this.session = undefined;
    localStorage.removeItem('session');
    this.router.navigate(['/auth/login']);
  }

  register({ name, email, password }: { name: string; email: string; password: string }) {
    return this.http.post(environment.BACKEND_API_URL + '/api/auth/register', { name, email, password });
  }

  forgotPassword(email: string) {
    return this.http.post(environment.BACKEND_API_URL + '/api/auth/forgot-password', { email });
  }

  resetPassword({ token, password }: { token: string; password: string }) {
    return this.http.post(environment.BACKEND_API_URL + '/api/auth/reset-password', { token, password });
  }
}
