import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { BranchListRequestDto, BranchListResponseDto } from '../../../../../store/branch/branch.models';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class BranchService {
  constructor(private readonly http: HttpClient) { }

  getBranchList(body: BranchListRequestDto): Observable<BranchListResponseDto> {
    return this.http.post<BranchListResponseDto>(`${BASE_API_URL}/master-service/branch/list`, body);
  }
}

