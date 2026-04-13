import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { KonsumenInfoComponent } from "../../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { ShowroomComponent } from "../../../../components/detail-approval-bm/showroom/showroom.component";
import { PrescreeningWatchlistKendaraanComponent } from '../../../../components/prescreening/prescreening-watchlist-kendaraan/prescreening-watchlist-kendaraan.component';
import { PrescreeningAssetRegistryComponent } from '../../../../components/prescreening/prescreening-asset-registry/prescreening-asset-registry.component';
import { PrescreeningMSurveyKendaraanComponent } from '../../../../components/prescreening/prescreening-m-survey-kendaraan/prescreening-m-survey-kendaraan.component';
import { PrescreeningSigmaApprovaComponent } from '../../../../components/prescreening/prescreening-sigma-approva/prescreening-sigma-approva.component';
import { PrescreeningSigmaFinancoreComponent } from '../../../../components/prescreening/prescreening-sigma-financore/prescreening-sigma-financore.component';
import { MatchingKendaraanGroup } from '../../../../store/matching-kendaraan/matching-kendaraan.models';
import { MatchingKendaraanApprovalState } from '../../../../store/matching-kendaraan/matching-kendaraan.state';
import { ClearMatchingKendaraanApproval, FetchMatchingKendaraanApproval } from '../../../../store/matching-kendaraan/matching-kendaraan.actions';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { Subject, Observable } from 'rxjs';

@Component({
  selector: 'app-matching-kendaraan',
  imports: [KonsumenInfoComponent, ShowroomComponent, PrescreeningWatchlistKendaraanComponent, PrescreeningAssetRegistryComponent, PrescreeningMSurveyKendaraanComponent, PrescreeningSigmaApprovaComponent, PrescreeningSigmaFinancoreComponent],
  templateUrl: './matching-kendaraan.component.html',
  styleUrl: './matching-kendaraan.component.scss'
})
export class MatchingKendaraanComponent implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly destroy$ = new Subject<void>();

  // STATE MANAGEMENT
  matchingKendaraanGroups$: Observable<MatchingKendaraanGroup[]> = this.store.select(MatchingKendaraanApprovalState.matchingKendaraanGroups);
  loading$: Observable<any> = this.store.select(MatchingKendaraanApprovalState.loading);
  error$: Observable<any> = this.store.select(MatchingKendaraanApprovalState.error);

  appId: string = '';

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('appid') || '';
    if (this.appId) {
      this.store.dispatch(new FetchMatchingKendaraanApproval(this.appId));
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(new ClearMatchingKendaraanApproval());
    this.destroy$.next();
    this.destroy$.complete();
  }
}

