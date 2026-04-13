export interface PrescreeningApprovalResponse {
    errorCode: string;
    errorMessage: string;
    data: {
        prescreeningGroups: PrescreeningGroup[];
    };
    fieldValidation: any;
}

export interface PrescreeningGroup {
    groupName: string;
    total: number;
}


