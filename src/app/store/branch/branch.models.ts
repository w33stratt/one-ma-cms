export interface BranchListRequestDto {
    branchName?: string;
    from?: string;
    to?: string;
    page: number;
    perPage: number;
}

export interface BranchDto {
    id: string;
    regionId: string;
    areaId: string;
    branchCode: string;
    branchName: string;
    productId: number;
    createdDate: string;
    createdBy: string;
    updatedDate: string;
    updatedBy: string;
}

export interface BranchListResponseDto {
    errorCode: string;
    errorMessage: string;
    data: {
        content: BranchDto[];
        pageNumber: number;
        pageSize: number;
        totalElements: number;
        totalPages: number;
        first: boolean;
        last: boolean;
        sort: {
            empty: boolean;
            sorted: boolean;
            unsorted: boolean;
        };
    };
    fieldValidation: any;
}
