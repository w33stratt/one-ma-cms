// branch.state.ts
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';
import { BranchService } from '../../views/bm/approval-bm/services/branch/branch.service';
import { BranchDto } from './branch.models';
import { LoadBranches, SetSelectedBranch } from './branch.actions';

// State Model
export interface BranchStateModel {
    branches: BranchDto[];
    selectedBranchId: string | null;
    totalElements: number;
    pageNumber: number;
    pageSize: number;
    loading: boolean;
}

@State<BranchStateModel>({
    name: 'branch',
    defaults: {
        branches: [],
        selectedBranchId: null,
        totalElements: 0,
        pageNumber: 0,
        pageSize: 10,
        loading: false
    }
})
@Injectable()
export class BranchState {
    constructor(private readonly branchService: BranchService) { }

    @Selector()
    static branches(state: BranchStateModel) {
        return state.branches;
    }

    @Selector()
    static selectedBranch(state: BranchStateModel) {
        return state.selectedBranchId;
    }

    @Selector()
    static pagination(state: BranchStateModel) {
        return {
            total: state.totalElements,
            pageNumber: state.pageNumber,
            pageSize: state.pageSize
        };
    }

    @Action(LoadBranches)
    loadBranches(ctx: StateContext<BranchStateModel>, { payload }: LoadBranches) {
        ctx.patchState({ loading: true });
        return this.branchService.getBranchList(payload).pipe(
            tap(res => {
                ctx.patchState({
                    branches: res.data.content,
                    totalElements: res.data.totalElements,
                    pageNumber: res.data.pageNumber,
                    pageSize: res.data.pageSize,
                    loading: false
                });
            })
        );
    }

    @Action(SetSelectedBranch)
    setSelectedBranch(ctx: StateContext<BranchStateModel>, { branchId }: SetSelectedBranch) {
        ctx.patchState({ selectedBranchId: branchId });
    }
}
