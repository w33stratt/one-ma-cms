import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, filter, switchMap, take } from 'rxjs/operators';
import { Store } from '@ngxs/store';
import { AuthState } from '../store/auth/auth.state';
import { RefreshToken, Logout } from '../store/auth/auth.actions';
import { UserProfileState } from '../store/user-profile/user-profile.state';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private readonly refreshSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
  private static REFRESH_GRACE_PERIOD_MS = 30_000; // 30 detik grace

  constructor(private readonly store: Store) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const authState = this.store.selectSnapshot(state => state.auth);
    const token = authState.token;
    const expireTime = authState.user?.expireTime;
    const refreshToken = authState.user?.refreshToken;
    const isUserProfileRequest = req.url.includes('/user/profile');
    let jabatanId = !isUserProfileRequest
      ? this.store.selectSnapshot(UserProfileState.getJabatanId)
      : null;
    if (!jabatanId && !isUserProfileRequest) {
      jabatanId = localStorage.getItem('jabatan_id');
    }
    const now = Date.now();
    const needRefresh = expireTime && now > expireTime - TokenInterceptor.REFRESH_GRACE_PERIOD_MS && refreshToken;
    const requestWithToken = token ? this.addHeaders(req, token, jabatanId || undefined, isUserProfileRequest) : req;
    if (needRefresh) {
      return this.handleRefresh(requestWithToken, next, jabatanId || undefined, isUserProfileRequest);
    }

    return next.handle(requestWithToken).pipe(
      catchError((err: HttpErrorResponse) => {
        // Jika 401 dan ada refresh token, coba refresh token dan retry request
        if (err.status === 401 && refreshToken) {
          return this.handleRefresh(requestWithToken, next, jabatanId || undefined, isUserProfileRequest);
        }
        return throwError(() => err);
      })
    );
  }

  private handleRefresh(req: HttpRequest<any>, next: HttpHandler, jabatanId?: string, skipJabatanHeader = false) {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshSubject.next(null);

      this.store.dispatch(new RefreshToken()).pipe(
        switchMap(() => this.store.select(AuthState.token).pipe(filter(token => !!token), take(1)))
      ).subscribe({
        next: (token) => {
          console.log('[Interceptor] Refresh token success, new token:', token);
          this.refreshSubject.next(token);
          this.isRefreshing = false;
        },
        error: () => {
          console.error('[Interceptor] Refresh token error');
          this.store.dispatch(new Logout());
          this.isRefreshing = false;
        }
      });
    }

    return this.refreshSubject.pipe(
      filter(token => !!token),
      take(1),
      switchMap(token => next.handle(this.addHeaders(req, token!, jabatanId, skipJabatanHeader))),
      catchError(err => {
        this.store.dispatch(new Logout());
        return throwError(() => err);
      })
    );
  }

  private addHeaders(req: HttpRequest<any>, token?: string, jabatanId?: string, skipJabatanHeader = false) {
    const authToken = token ?? this.store.selectSnapshot(AuthState.token);
    const headers: Record<string, string> = {};
    if (authToken) headers['Authorization'] = `Bearer ${authToken}`;
    if (!skipJabatanHeader && jabatanId) headers['X-Jabatan-Id'] = jabatanId;
    return req.clone({ setHeaders: headers });
  }
}
