import { State, Action, StateContext, Selector } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { FileActions } from './file.actions';;
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { FileService } from '../../services/file/file.service';
import { FileResponse } from '../../models/file.models';

export interface FileStateModel {
    files: Record<string, FileResponse | null>;
}

@State<FileStateModel>({
    name: 'file',
    defaults: {
        files: {},
    },
})
@Injectable()
export class FileState {
    constructor(private readonly fileService: FileService) { }

    @Selector()
    static getFile(state: FileStateModel) {
        return (id: string): FileResponse | null => state.files[id] || null;
    }

    @Action(FileActions.GetFile)
    getFile(ctx: StateContext<FileStateModel>, action: FileActions.GetFile) {
        const { id, isThumbnail } = action;
        return this.fileService.getFile(id, isThumbnail).pipe(
            tap((result) => {
                const state = ctx.getState();
                ctx.patchState({
                    files: { ...state.files, [id]: result },
                });
            }),
            catchError(() => {
                const state = ctx.getState();
                ctx.patchState({
                    files: { ...state.files, [id]: null },
                });
                return of(null);
            })
        );
    }

    @Action(FileActions.ClearFile)
    clearFile(ctx: StateContext<FileStateModel>, action: FileActions.ClearFile) {
        const state = ctx.getState();
        const { [action.id]: removed, ...rest } = state.files;
        ctx.patchState({ files: rest });
    }

    @Action(FileActions.ClearAllFiles)
    clearAllFiles(ctx: StateContext<FileStateModel>) {
        ctx.setState({ files: {} });
    }
}
