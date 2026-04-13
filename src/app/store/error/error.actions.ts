export class SetError {
    static readonly type = '[Error] Set Error';
    constructor(public code: string | number) { }
}
