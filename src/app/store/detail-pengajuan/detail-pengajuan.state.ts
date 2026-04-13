import { Action, Selector, State, StateContext } from "@ngxs/store";
import { DetailPengajuanGroup } from "./detail-pengajuan.models";
import { inject, Injectable } from "@angular/core";
import { DetailPengajuanService } from "../../views/bm/approval-bm/detail-pengajuan/services/detail-pengajuan.service";
import { ClearDetailPengajuanApproval, FetchDetailPengajuanApproval } from "./detail-pengajuan.actions";
import { catchError, tap, throwError } from "rxjs";

export interface DetailPengajuanApprovalStateModel {
    detailPengajuanGroups: DetailPengajuanGroup[];
    loading: boolean;
    error: string | null;
}

@State<DetailPengajuanApprovalStateModel>({
    name: 'detailPengajuanApproval',
    defaults: {
        detailPengajuanGroups: [],
        loading: false,
        error: null,
    },
})

@Injectable()
export class DetailPengajuanApprovalState {
    private readonly service = inject(DetailPengajuanService);

    // --- Selectors
    @Selector()
    static detailPengajuanGroups(state: DetailPengajuanApprovalStateModel) {
        return state.detailPengajuanGroups;
    }

    @Selector()
    static loading(state: DetailPengajuanApprovalStateModel) {
        return state.loading;
    }

    @Selector()
    static error(state: DetailPengajuanApprovalStateModel) {
        return state.error;
    }

    // --- Actions
    @Action(FetchDetailPengajuanApproval)
    fetchPrescreeningApproval(ctx: StateContext<DetailPengajuanApprovalStateModel>, action: FetchDetailPengajuanApproval) {
        ctx.patchState({ loading: true, error: null });
        return this.service.getDetailPengajuanApproval(action.id).pipe(
            tap((res) => {
                ctx.patchState({
                    detailPengajuanGroups: res.data.detailPengajuanGroups,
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

    @Action(ClearDetailPengajuanApproval)
    clearPrescreeningApproval(ctx: StateContext<DetailPengajuanApprovalStateModel>) {
        ctx.setState({
            detailPengajuanGroups: [],
            loading: false,
            error: null,
        });
    }
}