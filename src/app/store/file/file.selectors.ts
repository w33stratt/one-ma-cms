import { Selector } from '@ngxs/store';
import { FileStateModel } from '../../models/file.models';
import { FileState } from './file.state';

export class FileSelectors {
    @Selector([FileState])
    static fileById(state: FileStateModel) {
        return (id: string) => state.entities[id];
    }

    @Selector([FileState])
    static allFiles(state: FileStateModel) {
        return Object.values(state.entities);
    }

    @Selector([FileState])
    static isLoading(state: FileStateModel) {
        return state.loading;
    }
}
