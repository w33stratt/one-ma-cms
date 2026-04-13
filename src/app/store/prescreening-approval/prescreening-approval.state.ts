import { Action, Selector, State, StateContext } from "@ngxs/store";
import { PrescreeningGroup } from "./prescreening-approval.models";
import { inject, Injectable } from "@angular/core";
import { PrescreeningService } from "../../views/bm/approval-bm/prescreening/services/prescreening.service";
import { ClearPrescreeningApproval, FetchPrescreeningApproval } from "./prescreening-approval.actions";
import { catchError, tap, throwError } from "rxjs";

export interface PrescreeningApprovalStateModel {
    prescreeningGroups: PrescreeningGroup[];
    loading: boolean;
    error: string | null;
}

@State<PrescreeningApprovalStateModel>({
    name: 'prescreeningApproval',
    defaults: {
        prescreeningGroups: [],
        loading: false,
        error: null,
    },
})

@Injectable()
export class PrescreeningApprovalState {
    private readonly service = inject(PrescreeningService);

    // --- Selectors
    @Selector()
    static prescreeningGroups(state: PrescreeningApprovalStateModel) {
        return state.prescreeningGroups;
    }

    @Selector()
    static loading(state: PrescreeningApprovalStateModel) {
        return state.loading;
    }

    @Selector()
    static error(state: PrescreeningApprovalStateModel) {
        return state.error;
    }

    // --- Actions
    @Action(FetchPrescreeningApproval)
    fetchPrescreeningApproval(ctx: StateContext<PrescreeningApprovalStateModel>, action: FetchPrescreeningApproval) {
        ctx.patchState({ loading: true, error: null });
        return this.service.getPrescreeningApproval(action.id).pipe(
            tap((res) => {
                ctx.patchState({
                    prescreeningGroups: res.data.prescreeningGroups,
                    loading: false,
                    error: null,
                });
            }),
            catchError((err) => {
                ctx.patchState({ loading: false, error: err.message });
                return throwError(() => err);
            })
        );
    }

    @Action(ClearPrescreeningApproval)
    clearPrescreeningApproval(ctx: StateContext<PrescreeningApprovalStateModel>) {
        ctx.setState({
            prescreeningGroups: [],
            loading: false,
            error: null,
        });
    }
}