export interface ErrorStateModel {
    code: string | number;
    message: string;
}

export const DEFAULT_ERROR_STATE: ErrorStateModel = {
    code: 404,
    message: 'Halaman yang anda cari tidak ditemukan'
};
