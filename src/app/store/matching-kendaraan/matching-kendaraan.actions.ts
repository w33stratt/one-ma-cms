export class FetchMatchingKendaraanApproval {
    static readonly type = '[MatchingKendaraanApproval] Fetch';
    constructor(public id: string) { }
}

export class ClearMatchingKendaraanApproval {
    static readonly type = '[MatchingKendaraanApproval] Clear';
}
