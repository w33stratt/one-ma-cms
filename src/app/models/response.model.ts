export interface ApiResponseDTO<T> {
    errorCode: string;
    errorMessage: string;
    data: T;
    fieldValidation: FieldValidationDTO;
}

export interface FieldValidationDTO {
    [key: string]: any;
}

