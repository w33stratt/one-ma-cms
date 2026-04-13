import { Action, Selector, State, StateContext } from "@ngxs/store";
import { MatchingKendaraanGroup } from "./matching-kendaraan.models";
import { inject, Injectable } from "@angular/core";
import { MatchingKendaraanService } from "../../views/bm/approval-bm/matching-kendaraan/services/matching-kendaraan.service";
import { ClearMatchingKendaraanApproval, FetchMatchingKendaraanApproval } from "./matching-kendaraan.actions";
import { catchError, tap, throwError } from "rxjs";

export interface MatchingKendaraanApprovalStateModel {
    matchingKendaraanGroups: MatchingKendaraanGroup[];
    loading: boolean;
    error: string | null;
}

@State<MatchingKendaraanApprovalStateModel>({
    name: 'matchingKendaraanApproval',
    defaults: {
        matchingKendaraanGroups: [],
        loading: false,
        error: null,
    },
})

@Injectable()
export class MatchingKendaraanApprovalState {
    private readonly service = inject(MatchingKendaraanService);

    // --- Selectors
    @Selector()
    static matchingKendaraanGroups(state: MatchingKendaraanApprovalStateModel) {
        return state.matchingKendaraanGroups;
    }

    @Selector()
    static loading(state: MatchingKendaraanApprovalStateModel) {
        return state.loading;
    }

    @Selector()
    static error(state: MatchingKendaraanApprovalStateModel) {
        return state.error;
    }

    // --- Actions
    @Action(FetchMatchingKendaraanApproval)
    fetchMatchingKendaraanApproval(ctx: StateContext<MatchingKendaraanApprovalStateModel>, action: FetchMatchingKendaraanApproval) {
        ctx.patchState({ loading: true, error: null });
        return this.service.getPrescreeningApproval(action.id).pipe(
            tap((res) => {
                ctx.patchState({
                    matchingKendaraanGroups: res.data.matchingKendaraanGroups,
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

    @Action(ClearMatchingKendaraanApproval)
    clearMatchingKendaraanApproval(ctx: StateContext<MatchingKendaraanApprovalStateModel>) {
        ctx.setState({
            matchingKendaraanGroups: [],
            loading: false,
            error: null,
        });
    }
}