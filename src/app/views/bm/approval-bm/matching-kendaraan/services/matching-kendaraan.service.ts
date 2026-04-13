import { Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MatchingKendaaraanApprovalResponse } from '../../../../../store/matching-kendaraan/matching-kendaraan.models';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class MatchingKendaraanService {
  constructor(private readonly http: HttpClient) { }

  getPrescreeningApproval(id: string): Observable<MatchingKendaaraanApprovalResponse> {
    return this.http.get<MatchingKendaaraanApprovalResponse>(`${BASE_API_URL}/approval/${id}/matching`);
  }
}
