export interface UserPayload {
    nama?: string;
    nip?: string;
    role?: string;
    token?: string;
    refreshToken?: string;
    expireTime?: number;
    [k: string]: any;
}

export interface AuthStateModel {
    token: string | null;
    user: UserPayload | null;
    validatingToken: boolean;
    displayWSIndicator: boolean;
}

export const DEFAULT_AUTH_STATE: AuthStateModel = {
    token: null,
    user: null,
    validatingToken: false,
    displayWSIndicator: true
};
