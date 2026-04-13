import { State, Selector, Action, StateContext } from '@ngxs/store';
import { Injectable, inject } from '@angular/core';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { SummaryApprovalService } from '../../views/bm/approval-bm/summary-approval/services/summary-approval.service';
import {
    ClearSummaryApproval,
    FetchSummaryApproval,
    LockApproval,
    SaveApprovalDraft,
    UnlockApproval,
    UpdateApprovalDescription,
    UpdateUploadedDocs,
} from './summary-approval.action';
import {
    SummaryApprovalStateModel,
} from './summary-approval.models';

@State<SummaryApprovalStateModel>({
    name: 'summaryApproval',
    defaults: {
        summaryGroups: [],
        historyGroups: [],
        approvalDescription: '',
        uploadedDocs: {
            KK: [{ fileSrc: '', doctype: '', otherName: '' }],
            KEPEMILIKAN_REKENING_BANK: [{ fileSrc: '', doctype: '', otherName: '' }],
        },
        unlocking: false,
        unlockSuccess: false,
        unlockError: null,
        loading: false,
        error: null,
    },
})

@Injectable()
export class SummaryApprovalState {
    private readonly service = inject(SummaryApprovalService);

    // --- Selectors
    @Selector()
    static summaryGroups(state: SummaryApprovalStateModel) {
        return state.summaryGroups;
    }

    @Selector()
    static historyGroups(state: SummaryApprovalStateModel) {
        return state.historyGroups;
    }

    @Selector()
    static loading(state: SummaryApprovalStateModel) {
        return state.loading;
    }

    @Selector()
    static error(state: SummaryApprovalStateModel) {
        return state.error;
    }

    @Selector()
    static approvalDescription(state: SummaryApprovalStateModel) {
        return state.approvalDescription;
    }

    @Selector()
    static uploadedDocs(state: SummaryApprovalStateModel) {
        return state.uploadedDocs;
    }

    @Selector()
    static unlocking(state: SummaryApprovalStateModel) {
        return state.unlocking;
    }

    @Selector()
    static unlockSuccess(state: SummaryApprovalStateModel) {
        return state.unlockSuccess;
    }

    @Selector()
    static unlockError(state: SummaryApprovalStateModel) {
        return state.unlockError;
    }

    @Action(LockApproval)
    lockApproval(ctx: StateContext<SummaryApprovalStateModel>, action: LockApproval) {
        const { appId } = action;
        if (!appId) return;
        ctx.patchState({ loading: true, error: null });
        return this.service.lockApproval(appId).pipe(
            tap(() => {
                ctx.patchState({ loading: false });
                console.log('[LockApproval] Locked:', appId);
            }),
            catchError((err) => {
                ctx.patchState({ loading: false, error: err.message });
                console.warn('[LockApproval] Error:', err);
                return throwError(() => err);
            })
        );
    }

    @Action(SaveApprovalDraft)
    saveApprovalDraft(ctx: StateContext<SummaryApprovalStateModel>, action: SaveApprovalDraft) {
        const { appId, data } = action;
        if (!appId) return;
        return this.service.saveDraftApproval(appId, data).pipe(
            tap(() => {
                console.log('[SaveApprovalDraft] Draft tersimpan untuk appId:', appId);
            }),
            catchError((err) => {
                console.warn('[SaveApprovalDraft] Gagal menyimpan draft:', err);
                return throwError(() => err);
            })
        );
    }

    // --- Actions
    @Action(FetchSummaryApproval)
    fetchSummaryApproval(
        ctx: StateContext<SummaryApprovalStateModel>,
        action: FetchSummaryApproval
    ) {
        ctx.patchState({ loading: true, error: null });
        return this.service.getApprovalSummary(action.id).pipe(
            tap((res) => {
                ctx.patchState({
                    summaryGroups: res.data.summaryGroups,
                    historyGroups: res.data.historyGroups,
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

    @Action(ClearSummaryApproval)
    clearSummaryApproval(ctx: StateContext<SummaryApprovalStateModel>) {
        ctx.setState({
            summaryGroups: [],
            historyGroups: [],
            loading: false,
            error: null,
            approvalDescription: '',
            uploadedDocs: {
                KK: [{ fileSrc: '', doctype: '', otherName: '' }],
                KEPEMILIKAN_REKENING_BANK: [{ fileSrc: '', doctype: '', otherName: '' }],
            },
        });
    }

    @Action(UpdateApprovalDescription)
    updateApprovalDescription(
        ctx: StateContext<SummaryApprovalStateModel>,
        action: UpdateApprovalDescription
    ) {
        ctx.patchState({ approvalDescription: action.description });
    }

    @Action(UpdateUploadedDocs)
    updateUploadedDocs(
        ctx: StateContext<SummaryApprovalStateModel>,
        action: UpdateUploadedDocs
    ) {
        ctx.patchState({ uploadedDocs: action.docs });
    }

    @Action(UnlockApproval)
    unlockApproval(ctx: StateContext<SummaryApprovalStateModel>, action: UnlockApproval) {
        const { appId } = action;
        if (!appId) {
            console.warn('[UnlockApproval] appId kosong, aksi dibatalkan.');
            return;
        }
        ctx.patchState({ unlocking: true, unlockSuccess: false, unlockError: null });
        try {
            this.service.unlockApproval(appId);
            ctx.patchState({
                unlocking: false,
                unlockSuccess: true,
            });
            console.log('[UnlockApproval] Unlock request dikirim untuk appId:', appId);
        } catch (err: any) {
            ctx.patchState({
                unlocking: false,
                unlockError: err?.message || 'Gagal mengirim unlock request',
            });
            console.warn('[UnlockApproval] Error:', err);
        }
    }

}
