export interface FileResponse {
    id: string;
    url: string;
    mimeType?: string;
    name?: string;
    size?: number;
    isThumbnail?: boolean;
}

export interface FileStateModel {
    entities: Record<string, FileResponse>;
    loading: boolean;
    error: string | null;
}
