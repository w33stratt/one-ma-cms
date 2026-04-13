export interface MatchingKendaaraanApprovalResponse {
    errorCode: string;
    errorMessage: string;
    data: {
        matchingKendaraanGroups: MatchingKendaraanGroup[];
    };
    fieldValidation: any;
}

export interface MatchingKendaraanGroup {
    groupName: string;
    total: number;
}


