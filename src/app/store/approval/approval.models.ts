export interface ApprovalDTO {
    id: string;
    appId: string;
    branchName: string;
    namaKonsumen: string;
    createdDate: string;
    status: string;
}

export interface ApprovalResponse {
    errorCode: string;
    errorMessage: string;
    data: {
        totalElements: number;
        totalPages: number;
        pageable: {
            paged: boolean;
            pageNumber: number;
        };
        content: ApprovalDTO[];
    };
    fieldValidation: any;
}

export interface ApprovalStateModel {
    approvals: ApprovalDTO[];
    totalElements: number;
    totalPages: number;
    loading: boolean;
    errorMessage: string | null;
}
