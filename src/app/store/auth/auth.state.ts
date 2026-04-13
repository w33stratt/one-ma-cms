import { State, Selector, Action, StateContext } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { tap, catchError, finalize, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
    InitAuth,
    CheckTokenValidity,
    SetUserProfile,
    Logout,
    RefreshToken,
} from './auth.actions';
import { AuthStateModel, DEFAULT_AUTH_STATE } from './auth.model';
import { AuthService } from '../../services/auth/auth-service';

@State<AuthStateModel>({
    name: 'auth',
    defaults: DEFAULT_AUTH_STATE,
})
@Injectable()
export class AuthState {
    private isRefreshing = false;

    constructor(
        private readonly authService: AuthService,
        private readonly router: Router,
        private readonly toast: ToastrService
    ) { }

    // === SELECTORS ===
    @Selector() static token(state: AuthStateModel) { return state.token; }
    @Selector() static user(state: AuthStateModel) { return state.user; }
    @Selector() static validatingToken(state: AuthStateModel) { return state.validatingToken; }
    @Selector() static isTokenExpired(state: AuthStateModel) {
        if (!state.user?.expireTime) return true;
        return Date.now() > state.user.expireTime;
    }

    // === INIT AUTH ===
    @Action(InitAuth)
    initAuth(ctx: StateContext<AuthStateModel>, { queryParams }: InitAuth) {
        if (queryParams.token) {
            ctx.patchState({ validatingToken: true });
            return this.authService.loginWithSSO(queryParams.token).pipe(
                tap((res: any) => {
                    const data = res?.data;
                    if (!data) return;
                    const expiresSec = data?.expires?.seconds ?? 3600;
                    const expireTime = Date.now() + expiresSec * 1000;
                    ctx.patchState({
                        token: data.token,
                        user: {
                            nama: data.nama,
                            serviceToken: data.serviceToken,
                            refreshToken: data.refreshToken,
                            expireTime,
                        },
                        validatingToken: false,
                    });
                    ctx.dispatch(new CheckTokenValidity(data.token, queryParams.p));
                }),
                catchError((err) => {
                    this.toast.error(err?.error?.errorMessage || 'Login gagal');
                    ctx.patchState({ validatingToken: false });
                    return of(null);
                })
            );
        }
        const state = ctx.getState();
        if (!state.token) return ctx.dispatch(new Logout());
        if (AuthState.isTokenExpired(state)) {
            console.warn('[AuthState] Token expired saat init — melakukan refresh');
            return ctx.dispatch(new RefreshToken());
        }
        return of(null);
    }

    // === VALIDASI TOKEN ===
    @Action(CheckTokenValidity)
    checkTokenValidity(ctx: StateContext<AuthStateModel>, { redirect }: CheckTokenValidity) {
        ctx.patchState({ validatingToken: true });
        return this.authService.validateToken().pipe(
            tap((res) => {
                const data = res?.data;
                if (!data?.role) {
                    this.toast.error('Token tidak valid');
                    ctx.patchState({ validatingToken: false });
                    return;
                }
                const user = { ...(ctx.getState().user ?? {}), nip: data.nip, role: data.role };
                ctx.patchState({ user, validatingToken: false });
                if (redirect === 'main') {
                    this.router.navigate(['main']);
                } else {
                    this.router.navigate(['/main']);
                }
            }),
            catchError((err) => {
                this.toast.error(err?.error?.errorMessage || 'Validasi token gagal');
                ctx.patchState({ validatingToken: false });
                return of(null);
            })
        );
    }

    // === REFRESH TOKEN ===
    @Action(RefreshToken)
    refreshToken(ctx: StateContext<AuthStateModel>, { refreshToken }: RefreshToken) {
        if (this.isRefreshing) {
            console.log('[AuthState] Sudah sedang refresh, skip');
            return of(null);
        }
        this.isRefreshing = true;

        const state = ctx.getState();
        const tokenToUse = refreshToken ?? state.user?.refreshToken ?? '';
        if (!tokenToUse) {
            console.error('[AuthState] Tidak ada refresh token tersedia');
            this.isRefreshing = false;
            return ctx.dispatch(new Logout());
        }

        console.log('[AuthState] Memulai refresh token...', { tokenToUse });

        return this.authService.refreshAccessToken(state.token ?? '', tokenToUse).pipe(
            switchMap(res => {
                const data = res?.data;
                if (!data?.token || !data?.refreshToken) {
                    console.error('[AuthState] Refresh token gagal — token tidak ada');
                    return ctx.dispatch(new Logout());
                }

                const expireTime = Date.now() + (data.expires * 1000 || 3600 * 1000);

                ctx.patchState({
                    token: data.token,
                    user: {
                        ...(state.user ?? {}),
                        refreshToken: data.refreshToken,
                        expireTime
                    }
                });

                console.log('[AuthState] Refresh token sukses', { token: data.token, refreshToken: data.refreshToken, expireTime });

                return of(true);
            }),
            catchError(err => {
                console.error('[AuthState] Refresh token error', err);
                return ctx.dispatch(new Logout());
            }),
            finalize(() => {
                this.isRefreshing = false;
            })
        );
    }

    // === SET USER PROFILE ===
    @Action(SetUserProfile)
    setUserProfile(ctx: StateContext<AuthStateModel>, { productType, rating }: SetUserProfile) {
        const state = ctx.getState();
        ctx.patchState({
            user: { ...(state.user ?? {}), productType, rating }
        });
    }

    // === LOGOUT ===
    @Action(Logout)
    logout(ctx: StateContext<AuthStateModel>) {
        console.log('[AuthState] Logout dipanggil');
        ctx.setState(DEFAULT_AUTH_STATE);
        this.toast.error('Invalid Access');
        setTimeout(() => window.location.replace(environment.ssoApiUrl), 500);
    }
}

