import { ApprovalResponse } from './approval.models';

export class LoadApprovals {
    static readonly type = '[Approval] Load';
    constructor(
        public appIdOrKonsumen?: string,
        public branchId?: string,
        public page: number = 0,
        public size: number = 20,
        public sort?: string[]
    ) { }
}


export class LoadApprovalsSuccess {
    static readonly type = '[Approval] Load Success';
    constructor(public payload: ApprovalResponse) { }
}

export class LoadApprovalsFail {
    static readonly type = '[Approval] Load Fail';
    constructor(public errorMessage: string) { }
}

export class ResetApprovalState {
    static readonly type = '[Approval] Reset State';
}
