export class InitAuth {
    static readonly type = '[Auth] Init Auth';
    constructor(public queryParams: any, public currentUrl: string) { }
}

export class CheckTokenValidity {
    static readonly type = '[Auth] Check Token Validity';
    constructor(public token: string, public redirect?: string) { }
}

export class SetUserProfile {
    static readonly type = '[Auth] Set User Profile';
    constructor(public productType: any, public rating: string) { }
}

export class Logout {
    static readonly type = '[Auth] Logout';
}

export class RefreshToken {
    static readonly type = '[Auth] Refresh Token';
    constructor(public refreshToken?: string) { }
}
