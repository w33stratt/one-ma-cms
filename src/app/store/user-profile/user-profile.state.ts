import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { UserProfileDTO } from './user-profile.models';
import { UserProfileService } from '../../views/main/services/user-profile.service';
import { LoadUserProfile, LoadUserProfileFail, LoadUserProfileSuccess, ResetStateUserProfile } from './user-profile.actions';


export interface UserProfileStateModel {
    userProfile: UserProfileDTO | null;
    loading: boolean;
    errorMessage: string | null;
}

@State<UserProfileStateModel>({
    name: 'userProfile',
    defaults: {
        userProfile: null,
        loading: false,
        errorMessage: null
    }
})
@Injectable()
export class UserProfileState {
    constructor(private readonly userProfileService: UserProfileService) { }

    // Selectors
    @Selector()
    static isLoading(state: UserProfileStateModel | undefined) {
        return state?.loading ?? false;
    }

    @Selector()
    static getUserProfile(state: UserProfileStateModel | undefined) {
        return state?.userProfile ?? null;
    }

    @Selector()
    static getJabatanId(state: UserProfileStateModel) {
        return state?.userProfile?.jabatans?.[0]?.jabatan_id ?? null;
    }

    @Selector()
    static getMenus(state: UserProfileStateModel) {
        return state?.userProfile?.jabatans?.[0]?.menus ?? [];
    }

    @Selector()
    static getError(state: UserProfileStateModel | undefined) {
        return state?.errorMessage ?? null;
    }

    // Actions
    @Action(LoadUserProfile)
    loadUser(ctx: StateContext<UserProfileStateModel>, action: LoadUserProfile) {
        ctx.patchState({ loading: true, errorMessage: null });

        return this.userProfileService.getUserData(action.menuType).pipe(
            tap((res) => {
                if (res.errorCode === 'GEN-00') {
                    ctx.dispatch(new LoadUserProfileSuccess(res.data));
                } else {
                    ctx.dispatch(new LoadUserProfileFail(res.errorMessage));
                }
            }),
            catchError((err) => {
                ctx.dispatch(new LoadUserProfileFail(err.message));
                return of(null);
            })
        );
    }

    @Action(LoadUserProfileSuccess)
    loadUserSuccess(ctx: StateContext<UserProfileStateModel>, action: LoadUserProfileSuccess) {
        ctx.patchState({
            userProfile: action.payload,
            loading: false,
            errorMessage: null
        });

        // simpan jabatan_id utama supaya bisa diakses interceptor
        const jabatanId = action.payload?.jabatans?.[0]?.jabatan_id;
        if (jabatanId) {
            localStorage.setItem('jabatan_id', jabatanId);
        }
    }

    @Action(LoadUserProfileFail)
    loadUserFail(ctx: StateContext<UserProfileStateModel>, action: LoadUserProfileFail) {
        ctx.patchState({
            loading: false,
            errorMessage: action.errorMessage
        });
    }

    @Action(ResetStateUserProfile)
    resetStateUserProfile(ctx: StateContext<UserProfileStateModel>) {
        ctx.setState({
            userProfile: null,
            loading: false,
            errorMessage: null
        });
    }
}
