import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponseDTO } from '../../../models/response.model';
import { UserProfileDTO } from '../../../store/user-profile/user-profile.models';
import { environment } from '../../../../environments/environment';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {
  constructor(private readonly http: HttpClient) { }

  getUserData(menuType: string): Observable<ApiResponseDTO<UserProfileDTO>> {
    const params = new HttpParams().set('menuType', menuType);

    return this.http.get<ApiResponseDTO<UserProfileDTO>>(
      `${BASE_API_URL}/user/profile`,
      { params }
    );
  }


}
