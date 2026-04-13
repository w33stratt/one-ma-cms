import { BranchListRequestDto } from "./branch.models";

export class LoadBranches {
    static readonly type = '[Branch] Load';
    constructor(public payload: BranchListRequestDto) { }
}
export class SetSelectedBranch {
    static readonly type = '[Branch] Set Selected';
    constructor(public branchId: string | null) { }
}