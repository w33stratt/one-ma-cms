import { Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DetailPengajuanApprovalResponse } from '../../../../../store/detail-pengajuan/detail-pengajuan.models';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class DetailPengajuanService {
  constructor(private readonly http: HttpClient) { }

  getDetailPengajuanApproval(id: string): Observable<DetailPengajuanApprovalResponse> {
    return this.http.get<DetailPengajuanApprovalResponse>(`${BASE_API_URL}/approval/${id}/detail`);
  }
}
