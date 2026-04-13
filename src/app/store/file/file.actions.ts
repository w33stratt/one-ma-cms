export namespace FileActions {
    export class GetFile {
        static readonly type = '[File] Get File';
        constructor(public readonly id: string, public readonly isThumbnail: boolean = false) { }
    }

    export class ClearFile {
        static readonly type = '[File] Clear File';
        constructor(public readonly id: string) { }
    }

    export class ClearAllFiles {
        static readonly type = '[File] Clear All Files';
    }
}
