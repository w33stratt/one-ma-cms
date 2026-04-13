import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../store/auth/auth.state';
import { RefreshToken, Logout } from '../store/auth/auth.actions';
import { firstValueFrom, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export const authGuard: CanActivateFn = async () => {
  const store = inject(Store);
  const token = store.selectSnapshot(AuthState.token);
  const isExpired = store.selectSnapshot(AuthState.isTokenExpired);
  if (!token) {
    store.dispatch(new Logout());
    return false;
  }
  if (isExpired) {
    const refreshToken = store.selectSnapshot(state => state.auth.user?.refreshToken);
    if (!refreshToken) {
      store.dispatch(new Logout());
      return false;
    }
    try {
      const result = await firstValueFrom(
        store.dispatch(new RefreshToken(refreshToken)).pipe(
          map(() => true),
          catchError(() => of(false))
        )
      );
      if (!result) {
        console.warn('[AuthGuard] Refresh token gagal, logout');
        store.dispatch(new Logout());
        return false;
      }
    } catch {
      store.dispatch(new Logout());
      return false;
    }
  }
  return true;
};
