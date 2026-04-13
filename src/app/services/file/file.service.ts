import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface FileResponse {
  id: string;
  url: string;
  mimeType?: string;
  name?: string;
}

@Injectable({ providedIn: 'root' })
export class FileService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/files';

  getFile(id: string, isThumbnail: boolean = false): Observable<FileResponse> {
    return this.http.get<FileResponse>(`${this.baseUrl}/${id}`, {
      params: { isThumbnail },
    }).pipe(
      map((res: any) => ({
        id,
        url: res.url ?? `data:${res.mimeType};base64,${res.data}`,
        mimeType: res.mimeType,
        name: res.name,
      }))
    );
  }
}
