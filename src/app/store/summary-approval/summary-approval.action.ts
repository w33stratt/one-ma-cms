export class FetchSummaryApproval {
    static readonly type = '[SummaryApproval] Fetch';
    constructor(public id: string) { }
}

export class ClearSummaryApproval {
    static readonly type = '[SummaryApproval] Clear';
}

export class UpdateApprovalDescription {
    static readonly type = '[SummaryApproval] Update Description';
    constructor(public description: string) { }
}

export class UpdateUploadedDocs {
    static readonly type = '[SummaryApproval] Update Uploaded Docs';
    constructor(public docs: any) { }
}

export class UnlockApproval {
    static readonly type = '[SummaryApproval] Unlock';
    constructor(public appId: string) { }
}

export class LockApproval {
    static readonly type = '[SummaryApproval] Lock';
    constructor(public appId: string) { }
}

export class SaveApprovalDraft {
    static readonly type = '[SummaryApproval] Save Draft';
    constructor(public appId: string, public data: any) { }
}

