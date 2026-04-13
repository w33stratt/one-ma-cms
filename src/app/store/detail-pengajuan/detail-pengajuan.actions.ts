export class FetchDetailPengajuanApproval {
    static readonly type = '[DetaialPengajuanApproval] Fetch';
    constructor(public id: string) { }
}

export class ClearDetailPengajuanApproval {
    static readonly type = '[DetaialPengajuanApproval] Clear';
}
