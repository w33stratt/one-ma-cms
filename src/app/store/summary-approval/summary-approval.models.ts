export interface SummaryApprovalResponse {
    errorCode: string;
    errorMessage: string;
    data: {
        summaryGroups: SummaryGroup[];
        historyGroups: HistoryGroup[];
    };
    fieldValidation: any;
}

export interface SummaryGroup {
    groupName: string;
    total: number;
}

export interface HistoryGroup {
    status: string;
    details: HistoryDetail[];
}

export interface HistoryDetail {
    namaApprover: string;
    jabatan: string;
    statusAplikasi: string;
    approvedDate: string;
    catatan: string;
}

export interface SummaryApprovalStateModel {
    summaryGroups: SummaryGroup[];
    historyGroups: HistoryGroup[];
    approvalDescription: string;
    uploadedDocs: any;
    loading: boolean;
    error: string | null;
}

export interface SummaryApprovalStateModel {
    summaryGroups: SummaryGroup[];
    historyGroups: HistoryGroup[];
    loading: boolean;
    error: string | null;
    approvalDescription: string;
    uploadedDocs: any;
    unlocking?: boolean;
    unlockSuccess?: boolean;
    unlockError?: string | null;
}

