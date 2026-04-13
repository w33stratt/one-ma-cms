import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { SummaryApprovalResponse } from '../../../../../store/summary-approval/summary-approval.models';
import { AuthState } from '../../../../../store/auth/auth.state';
import { Store } from '@ngxs/store';

const BASE_API_URL = environment.baseApiUrl;

@Injectable({
  providedIn: 'root'
})
export class SummaryApprovalService {
  constructor(private readonly http: HttpClient, private readonly store: Store) { }

  getApprovalSummary(id: string): Observable<SummaryApprovalResponse> {
    return this.http.get<SummaryApprovalResponse>(`${BASE_API_URL}/approval/${id}/summary`);
  }

  unlockApproval(appId: string): void {
    if (!appId) return;
    const token = this.store.selectSnapshot(AuthState.token);
    if (!token) {
      console.warn('[Unlock] Token tidak tersedia, unlock dibatalkan');
      return;
    }
    const url = `${BASE_API_URL}/approval/${appId}/unlock`;
    const payload = JSON.stringify({ appId });
    try {
      const blob = new Blob([payload], { type: 'application/json' });
      const beaconSuccess = navigator.sendBeacon(url, blob);
      if (beaconSuccess) {
        console.log('[Unlock] Unlock request dikirim menggunakan sendBeacon untuk appId:', appId);
      } else {
        console.warn('[Unlock] Gagal mengirim unlock request menggunakan sendBeacon');
      }
    } catch (err) {
      console.warn('[Unlock] Error saat mengirim unlock request:', err);
    }
  }

  lockApproval(appId: string): Observable<any> {
    if (!appId) return new Observable();
    const token = this.store.selectSnapshot(AuthState.token);
    if (!token) {
      console.warn('[Lock] Token tidak tersedia, lock dibatalkan');
      return new Observable();
    }
    const url = `${BASE_API_URL}/approval/${appId}/lock`;
    return this.http.post(url, { appId });
  }

  saveDraftApproval(appId: string, data: any): Observable<any> {
    if (!appId) return new Observable();
    const token = this.store.selectSnapshot(AuthState.token);
    if (!token) {
      console.warn('[Save Draft] Token tidak tersedia, penyimpanan dibatalkan');
      return new Observable();
    }
    const url = `${BASE_API_URL}/approval/${appId}/draft`;
    return this.http.post(url, data);
  }

}
