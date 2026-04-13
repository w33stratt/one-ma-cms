export interface DetailPengajuanApprovalResponse {
    errorCode: string;
    errorMessage: string;
    data: {
        detailPengajuanGroups: DetailPengajuanGroup[];
    };
    fieldValidation: any;
}

export interface DetailPengajuanGroup {
    groupName: string;
    total: number;
}


