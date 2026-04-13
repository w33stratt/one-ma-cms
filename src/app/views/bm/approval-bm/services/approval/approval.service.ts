import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../../environments/environment';
import { Observable } from 'rxjs';
import { ApprovalResponse } from '../../../../../store/approval/approval.models';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class ApprovalService {
  private readonly baseUrl = `${environment.baseApiUrl}/approval`;

  constructor(private readonly http: HttpClient) { }

  getApprovals(
    appIdOrKonsumen?: string,
    branchId?: string,
    page = 0,
    size = 20,
    sort?: string[]
  ): Observable<ApprovalResponse> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (appIdOrKonsumen) {
      params = params.set('appIdOrKonsumen', appIdOrKonsumen);
    }
    if (branchId) {
      params = params.set('branchId', branchId);
    }
    if (sort?.length) {
      sort.forEach(s => (params = params.append('sort', s)));
    }

    return this.http.get<ApprovalResponse>(this.baseUrl, {
      params,
      observe: 'body'
    });
  }
}
