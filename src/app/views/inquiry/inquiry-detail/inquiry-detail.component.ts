import { AfterViewInit, Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { TitleHeaderComponent } from "../../../components/title-header/title-header.component";
import { TabsetComponent } from 'ngx-bootstrap/tabs';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TabDirective } from "ngx-bootstrap/tabs";
import { TabHeadingDirective } from "ngx-bootstrap/tabs";
import { InquiryPrescreeningComponent } from "../inquiry-prescreening/inquiry-prescreening.component";
import { InquiryGeneralComponent } from "../inquiry-general/inquiry-general.component";
import { InquiryFapComponent } from "../inquiry-fap/inquiry-fap.component";
import { InquiryEcnPenjaminComponent } from "../inquiry-ecn-penjamin/inquiry-ecn-penjamin.component";
import { InquiryLoanDataComponent } from "../inquiry-loan-data/inquiry-loan-data.component";
import { InquiryCollateralComponent } from "../inquiry-collateral/inquiry-collateral.component";
import { InquiryMatchingResultComponent } from "../inquiry-matching-result/inquiry-matching-result.component";
import { InquiryPenyimpanganComponent } from "../inquiry-penyimpangan/inquiry-penyimpangan.component";
import { InquiryKonsumenComponent } from "../inquiry-konsumen/inquiry-konsumen.component";
import { InquirySummaryComponent } from "../inquiry-summary/inquiry-summary.component";
import { InquiryHistoryApprovalComponent } from "../inquiry-history-approval/inquiry-history-approval.component";

@Component({
  selector: 'app-inquiry-detail',
  standalone: true,
  imports: [TitleHeaderComponent, TabsetComponent, CommonModule, TabDirective, TabHeadingDirective, InquiryPrescreeningComponent, InquiryGeneralComponent, InquiryFapComponent, InquiryEcnPenjaminComponent, InquiryLoanDataComponent, InquiryCollateralComponent, InquiryMatchingResultComponent, InquiryPenyimpanganComponent, InquiryKonsumenComponent, InquirySummaryComponent, InquiryHistoryApprovalComponent],
  templateUrl: './inquiry-detail.component.html',
  styleUrls: ['./inquiry-detail.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class InquiryDetailComponent implements OnInit, AfterViewInit {
  @ViewChild('pengajuanTabs', { static: false }) pengajuanTabs?: TabsetComponent;

  tab = {
    Summary: { loaded: true, id: 'Summary' },
    HistoryApproval: { loaded: true, id: 'HistoryApproval' },
    PreScreening: { loaded: true, id: 'PreScreening' },
    Konsumen: { loaded: true, id: 'Konsumen' },
    General: { loaded: true, id: 'General' },
    FAP: { loaded: true, id: 'FAP' },
    ECNPenjamin: { loaded: true, id: 'ECN&ECNPenjamin' },
    MatchingResult: { loaded: true, id: 'MatchingResult' },
    Collateral: { loaded: true, id: 'Collateral' },
    LoanData: { loaded: true, id: 'LoanData' },
    Penyimpangan: { loaded: true, id: 'Penyimpangan' },
  }

  constructor(
    private readonly activeRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.pengajuanTabs?.tabs?.[0]) {
        this.pengajuanTabs.tabs[0].active = true;
      }
    }, 100);
  }

  onSelectTab(tab: { loaded: boolean; }) {
    tab.loaded = true;
    this.setUIBehavior(tab);
  }

  setUIBehavior(tab: { loaded?: boolean; id?: any; }) {
    setTimeout(() => {
      const selector = `#${tab.id} .pengajuan-content`;
      const targetEl = document.querySelector(selector);
      if (targetEl) {
        targetEl.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  }

}
