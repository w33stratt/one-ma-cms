import { Component } from '@angular/core';
import { TitleHeaderComponent } from "../../../../components/title-header/title-header.component";
import { StepComponent } from "../../../../components/step/step.component";
import { CommonModule } from '@angular/common';
import { DataSummaryComponent } from "../../../../components/credit-analyst-data/data-summary/data-summary.component";
import { DataDokumenPendingCaComponent } from "../../../../components/credit-analyst-data/data-dokumen-pending-ca/data-dokumen-pending-ca.component";
import { DataHistoryApprovalComponent } from "../../../../components/credit-analyst-data/data-history-approval/data-history-approval.component";
import { DataPrescreeningKonsumenComponent } from "../../../../components/credit-analyst-data/data-prescreening-konsumen/data-prescreening-konsumen.component";
import { DataMatchingKendaraanComponent } from "../../../../components/credit-analyst-data/data-matching-kendaraan/data-matching-kendaraan.component";
import { DataDetailPengajuanComponent } from "../../../../components/credit-analyst-data/data-detail-pengajuan/data-detail-pengajuan.component";
import { DataMetaComponent } from "../../../../components/data-meta/data-meta.component";
import { ButtonActionFooterComponent } from "../../../../components/credit-analyst-data/button-action-footer/button-action-footer.component";
import { IBottomButtonConfig } from '../../../../components/credit-analyst-data/button-action-footer/button-button-config.interface';

@Component({
  selector: 'app-credit-analyst-pending-review',
  standalone: true,
  imports: [TitleHeaderComponent, StepComponent, CommonModule, DataSummaryComponent, DataDokumenPendingCaComponent, DataHistoryApprovalComponent, DataPrescreeningKonsumenComponent, DataMatchingKendaraanComponent, DataDetailPengajuanComponent, DataMetaComponent, ButtonActionFooterComponent],
  templateUrl: './credit-analyst-pending-review.component.html',
  styleUrl: './credit-analyst-pending-review.component.scss'
})
export class CreditAnalystPendingReviewComponent {

  loadingStep = false;
  activeStep = 0;
  activeStepId = 1;

  Step = {
    Summary: 1,
    DokumenPendingCA: 2,
    HistoryApproval: 3,
    PreScreeningKonsumen: 4,
    MatchingKendaraan: 5,
    DetailPengajuan: 6,
  }

  steps = [{
    id: 1,
    label: 'Summary',
    icon: 'assets/icons/summary-icon.svg',
    icon_active: 'assets/icons/summary-icon.svg',
    active: true,
    loaded: true,
    carCondition: 'all'
  },
  {
    id: 2,
    label: 'Dokumen Pending CA',
    icon: 'assets/icons/dokumen-pending-ca-icon.svg',
    icon_active: 'assets/icons/dokumen-pending-ca-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  },
  {
    id: 3,
    label: 'History Approval',
    icon: 'assets/icons/history-approval-icon.svg',
    icon_active: 'assets/icons/history-approval-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  },
  {
    id: 4,
    label: 'Pre-Screening Konsumen',
    icon: 'assets/icons/prescreening-konsumen-icon.svg',
    icon_active: 'assets/icons/prescreening-konsumen-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  },
  {
    id: 5,
    label: 'Matching Kendaraan',
    icon: 'assets/icons/matching-kendaraan-icon.svg',
    icon_active: 'assets/icons/matching-kendaraan-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  },
  {
    id: 6,
    label: 'Detail Pengajuan',
    icon: 'assets/icons/detail-pengajuan-icon.svg',
    icon_active: 'assets/icons/detail-pengajuan-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  }]

  handleActivatedStep(step: any) {
    this.activeStep = step;
    this.activeStepId = this.steps[step].id;
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  bottomButtonConfigs: IBottomButtonConfig[] = [
    {
      label: 'Reject',
      action: 'reject',
      styleClass: 'btn-bcaf btn-bcaf-danger-outline text-danger w-100',
    },
    {
      label: 'Pending',
      action: 'pending',
      styleClass: 'btn-bcaf btn-bcaf-outline w-100',
    },
    {
      label: 'Recommended with Condition',
      action: 'recommendedWithCondition',
      styleClass: 'btn-bcaf btn-bcaf-outline w-100',
    },
    {
      label: 'Recommended',
      action: 'recommended',
      styleClass: 'btn-bcaf btn-bcaf-primary w-100',
    },
  ];

  onBottomButtonClick(action: 'reject' | 'pending' | 'recommendedWithCondition' | 'recommended'): void {
    switch (action) {
      case 'reject':
        break;
      case 'pending':
        break;
      case 'recommendedWithCondition':
        break;
      case 'recommended':
        break;
      default:
        break;
    }
  }
}
