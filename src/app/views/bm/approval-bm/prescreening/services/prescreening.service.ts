import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PrescreeningApprovalResponse } from '../../../../../store/prescreening-approval/prescreening-approval.models';
import { environment } from '../../../../../../environments/environment';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class PrescreeningService {
  constructor(private readonly http: HttpClient) { }

  getPrescreeningApproval(id: string): Observable<PrescreeningApprovalResponse> {
    return this.http.get<PrescreeningApprovalResponse>(`${BASE_API_URL}/approval/${id}/pre-screening`);
  }
}
