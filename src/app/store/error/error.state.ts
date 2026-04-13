import { State, Selector, Action, StateContext } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { DEFAULT_ERROR_STATE, ErrorStateModel } from './error.model';
import { SetError } from './error.actions';

@State<ErrorStateModel>({
    name: 'error',
    defaults: DEFAULT_ERROR_STATE
})
@Injectable()
export class ErrorState {

    @Selector()
    static code(state: ErrorStateModel) {
        return state.code;
    }

    @Selector()
    static message(state: ErrorStateModel) {
        return state.message;
    }

    @Action(SetError)
    setError(ctx: StateContext<ErrorStateModel>, { code }: SetError) {
        const messages: Record<string, string> = {
            '403': 'Anda tidak bisa mengakses halaman ini',
            '404': 'Halaman yang anda cari tidak ditemukan'
        };

        ctx.patchState({
            code,
            message: messages[code] ?? 'Terjadi kesalahan'
        });
    }
}
