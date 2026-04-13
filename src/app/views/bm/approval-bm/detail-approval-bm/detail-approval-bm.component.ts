import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faCar, faFileAlt, faHistory, faList, faUserCheck } from '@fortawesome/free-solid-svg-icons';
import { SummaryApprovalComponent } from '../summary-approval/summary-approval.component';
import { TitleHeaderComponent } from '../../../../components/title-header/title-header.component';
import { MatchingKendaraanComponent } from '../matching-kendaraan/matching-kendaraan.component';
import { DetailPengajuanComponent } from '../detail-pengajuan/detail-pengajuan.component';
import { PrescreeningComponent } from '../prescreening/prescreening.component';

@Component({
  selector: 'app-detail-approval-bm',
  imports: [FontAwesomeModule, SummaryApprovalComponent, TitleHeaderComponent, MatchingKendaraanComponent, DetailPengajuanComponent, PrescreeningComponent],
  templateUrl: './detail-approval-bm.component.html',
  styleUrl: './detail-approval-bm.component.scss'
})
export class DetailApprovalBmComponent {
  fa = { faArrowLeft, faList, faHistory, faUserCheck, faCar, faFileAlt };

  activeTab: 'summary' | 'prescreening' | 'matching-kendaraan' | 'detail-pengajuan' | 'pengajuan' = 'summary';

  setTab(tab: any) {
    this.activeTab = tab;
  }

  back() {
    window.history.back();
  }
}

