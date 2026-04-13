import { UserProfileDTO } from "./user-profile.models";

export class LoadUserProfile {
    static readonly type = '[User Profile] Load';
    constructor(public menuType: string) { }
}


export class LoadUserProfileSuccess {
    static readonly type = '[User Profile] Load Success';
    constructor(public payload: UserProfileDTO) { }
}

export class LoadUserProfileFail {
    static readonly type = '[User Profile] Load Fail';
    constructor(public errorMessage: string) { }
}

export class ResetStateUserProfile {
    static readonly type = '[User Profile] Reset State';
}
