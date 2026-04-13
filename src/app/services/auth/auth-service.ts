import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private readonly http: HttpClient) { }

  // === LOGIN DENGAN SSO ===
  loginWithSSO(oneTimePassword: string): Observable<any> {
    return this.http.get(`${BASE_API_URL}/auth/login`, {
      params: { oneTimePassword },
    });
  }

  // === VALIDASI TOKEN ===
  validateToken(): Observable<any> {
    return this.http.post(`${BASE_API_URL}/auth/validate`, {});
  }

  // === REFRESH TOKEN ===
  refreshAccessToken(accessToken: string, refreshToken: string): Observable<any> {
    return this.http.post(`${BASE_API_URL}/auth/refresh`, { accessToken, refreshToken });
  }

  logout(): Observable<any> {
    return this.http.post(`${BASE_API_URL}/auth/logout`, {});
  }
}
