import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { ApprovalDTO, ApprovalResponse, ApprovalStateModel } from './approval.models';
import { LoadApprovals, LoadApprovalsFail, LoadApprovalsSuccess, ResetApprovalState } from './approval.actions';
import { catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApprovalService } from '../../views/bm/approval-bm/services/approval/approval.service';

@State<ApprovalStateModel>({
    name: 'approval',
    defaults: {
        approvals: [],
        totalElements: 0,
        totalPages: 0,
        loading: false,
        errorMessage: null
    }
})
@Injectable()
export class ApprovalState {
    constructor(private readonly approvalService: ApprovalService) { }

    // Selectors
    @Selector()
    static approvals(state: ApprovalStateModel): ApprovalDTO[] {
        return state.approvals;
    }

    @Selector()
    static isLoading(state: ApprovalStateModel): boolean {
        return state.loading;
    }

    @Selector()
    static totalElements(state: ApprovalStateModel): number {
        return state.totalElements;
    }

    @Selector()
    static totalPages(state: ApprovalStateModel): number {
        return state.totalPages;
    }

    @Selector()
    static error(state: ApprovalStateModel): string | null {
        return state.errorMessage;
    }

    // Actions
    @Action(LoadApprovals)
    loadApprovals(ctx: StateContext<ApprovalStateModel>, action: LoadApprovals) {
        ctx.patchState({ loading: true, errorMessage: null });
        return this.approvalService
            .getApprovals(action.appIdOrKonsumen, action.branchId, action.page, action.size, action.sort)
            .pipe(
                tap((res: ApprovalResponse) => {
                    if (res.errorCode === 'GEN-00') {
                        ctx.dispatch(new LoadApprovalsSuccess(res));
                    } else {
                        ctx.dispatch(new LoadApprovalsFail(res.errorMessage));
                    }
                }),
                catchError(err => {
                    ctx.dispatch(new LoadApprovalsFail(err.message));
                    return of(null);
                })
            );
    }

    @Action(LoadApprovalsSuccess)
    loadApprovalsSuccess(ctx: StateContext<ApprovalStateModel>, action: LoadApprovalsSuccess) {
        const res = action.payload;
        ctx.patchState({
            approvals: res.data.content ?? [],
            totalElements: res.data.totalElements,
            totalPages: res.data.totalPages,
            loading: false,
            errorMessage: null
        });
    }

    @Action(LoadApprovalsFail)
    loadApprovalsFail(ctx: StateContext<ApprovalStateModel>, action: LoadApprovalsFail) {
        ctx.patchState({
            loading: false,
            errorMessage: action.errorMessage
        });
    }

    @Action(ResetApprovalState)
    resetState(ctx: StateContext<ApprovalStateModel>) {
        ctx.setState({
            approvals: [],
            totalElements: 0,
            totalPages: 0,
            loading: false,
            errorMessage: null
        });
    }
}
