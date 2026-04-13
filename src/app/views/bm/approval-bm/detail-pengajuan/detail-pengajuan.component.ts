import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { KonsumenInfoComponent } from '../../../../components/detail-approval-bm/konsumen-info/konsumen-info.component';
import { Store } from '@ngxs/store';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { DetailPengajuanGroup } from '../../../../store/detail-pengajuan/detail-pengajuan.models';
import { DetailPengajuanApprovalState } from '../../../../store/detail-pengajuan/detail-pengajuan.state';
import { ClearDetailPengajuanApproval, FetchDetailPengajuanApproval } from '../../../../store/detail-pengajuan/detail-pengajuan.actions';
import { SummaryEcnPenjaminComponent } from "../../../../components/summary/summary-ecn-penjamin/summary-ecn-penjamin.component";
import { SummaryKonsumenComponent } from '../../../../components/summary/summary-konsumen/summary-konsumen.component';
import { SummaryGeneralComponent } from '../../../../components/summary/summary-general/summary-general.component';
import { SummaryFapComponent } from '../../../../components/summary/summary-fap/summary-fap.component';
import { SummaryMatchingResultComponent } from "../../../../components/summary/summary-matching-result/summary-matching-result.component";
import { SummaryLoanDataComponent } from "../../../../components/summary/summary-loan-data/summary-loan-data.component";
import { SummaryPenyimpanganComponent } from "../../../../components/summary/summary-penyimpangan/summary-penyimpangan.component";

@Component({
  selector: 'app-detail-pengajuan',
  imports: [FontAwesomeModule, CommonModule, KonsumenInfoComponent, SummaryEcnPenjaminComponent, SummaryKonsumenComponent, SummaryGeneralComponent, SummaryFapComponent, SummaryMatchingResultComponent, SummaryLoanDataComponent, SummaryPenyimpanganComponent],
  templateUrl: './detail-pengajuan.component.html',
  styleUrl: './detail-pengajuan.component.scss'
})
export class DetailPengajuanComponent implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly destroy$ = new Subject<void>();

  // STATE MANAGEMENT
  detailPengajuanGroups$: Observable<DetailPengajuanGroup[]> = this.store.select(DetailPengajuanApprovalState.detailPengajuanGroups);
  loading$: Observable<any> = this.store.select(DetailPengajuanApprovalState.loading);
  error$: Observable<any> = this.store.select(DetailPengajuanApprovalState.error);

  detailPengajuan = [
    { title: 'Konsumen', content: 'Analisa karakter konsumen...' },
    { title: 'General', content: 'Analisa kemampuan bayar...' },
    { title: 'FAP', content: 'Analisa kemampuan bayar...' },
    { title: 'ECN & Penjamin', content: 'Analisa kemampuan bayar...' },
    { title: 'Matching Result', content: 'Analisa kemampuan bayar...' },
    { title: 'Load Data', content: 'Analisa kemampuan bayar...' },
    { title: 'Penyimpangan', content: 'Analisa kemampuan bayar...' },
  ];

  openIndex: number | null = null;

  faChevronDown = faChevronDown;
  faChevronUp = faChevronUp;

  toggleAccordion(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }

  ngOnInit(): void {
    const appid = this.route.snapshot.paramMap.get('appid')!;
    if (appid) {
      this.store.dispatch(new FetchDetailPengajuanApproval(appid));
    } else {
      console.error('App ID is missing in the route parameters.');
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(new ClearDetailPengajuanApproval());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
