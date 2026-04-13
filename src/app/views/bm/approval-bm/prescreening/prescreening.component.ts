import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { PrescreeningAnalisaLimaCComponent } from '../../../../components/prescreening/prescreening-analisa-lima-c/prescreening-analisa-lima-c.component';
import { PrescreeningDukcapilComponent } from '../../../../components/prescreening/prescreening-dukcapil/prescreening-dukcapil.component';
import { PrescreeningEngineScoringComponent } from '../../../../components/prescreening/prescreening-engine-scoring/prescreening-engine-scoring.component';
import { PrescreeningMSurveyKonsumenComponent } from '../../../../components/prescreening/prescreening-m-survey-konsumen/prescreening-m-survey-konsumen.component';
import { PrescreeningMatchingExternalComponent } from '../../../../components/prescreening/prescreening-matching-external/prescreening-matching-external.component';
import { PrescreeningPlafondKkbComponent } from '../../../../components/prescreening/prescreening-plafond-kkb/prescreening-plafond-kkb.component';
import { PrescreeningSlikComponent } from '../../../../components/prescreening/prescreening-slik/prescreening-slik.component';
import { PrescreeningWatchlistKonsumenComponent } from '../../../../components/prescreening/prescreening-watchlist-konsumen/prescreening-watchlist-konsumen.component';
import { PrescreeningZonaKodeposComponent } from '../../../../components/prescreening/prescreening-zona-kodepos/prescreening-zona-kodepos.component';
import { KonsumenInfoComponent } from '../../../../components/detail-approval-bm/konsumen-info/konsumen-info.component';
import { Store } from '@ngxs/store';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { ClearPrescreeningApproval, FetchPrescreeningApproval } from '../../../../store/prescreening-approval/prescreening-approval.actions';
import { PrescreeningGroup } from '../../../../store/prescreening-approval/prescreening-approval.models';
import { PrescreeningApprovalState } from '../../../../store/prescreening-approval/prescreening-approval.state';
import { PrescreeningHistoryRoKonsumenComponent } from "./prescreening-history-ro-konsumen/prescreening-history-ro-konsumen.component";

@Component({
  selector: 'app-prescreening',
  imports: [PrescreeningDukcapilComponent, KonsumenInfoComponent,
    PrescreeningWatchlistKonsumenComponent, PrescreeningEngineScoringComponent, PrescreeningSlikComponent, PrescreeningMSurveyKonsumenComponent, PrescreeningZonaKodeposComponent, PrescreeningPlafondKkbComponent,
    PrescreeningAnalisaLimaCComponent, PrescreeningMatchingExternalComponent, PrescreeningHistoryRoKonsumenComponent],
  templateUrl: './prescreening.component.html',
  styleUrl: './prescreening.component.scss'
})
export class PrescreeningComponent implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly destroy$ = new Subject<void>();

  // STATE MANAGEMENT
  prescreeningGroups$: Observable<PrescreeningGroup[]> = this.store.select(PrescreeningApprovalState.prescreeningGroups);
  loading$: Observable<any> = this.store.select(PrescreeningApprovalState.loading);
  error$: Observable<any> = this.store.select(PrescreeningApprovalState.error);

  appId: string = '';

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('appid') || '';
    if (this.appId) {
      this.store.dispatch(new FetchPrescreeningApproval(this.appId));
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(new ClearPrescreeningApproval());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
