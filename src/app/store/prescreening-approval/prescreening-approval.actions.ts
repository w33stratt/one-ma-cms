export class FetchPrescreeningApproval {
    static readonly type = '[PrescreeningApproval] Fetch';
    constructor(public id: string) { }
}

export class ClearPrescreeningApproval {
    static readonly type = '[PrescreeningApproval] Clear';
}
