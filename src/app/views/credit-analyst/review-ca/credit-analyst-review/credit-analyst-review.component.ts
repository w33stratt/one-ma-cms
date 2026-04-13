import { Component } from '@angular/core';
import { TitleHeaderComponent } from "../../../../components/title-header/title-header.component";
import { CommonModule } from '@angular/common';
import { StepComponent } from "../../../../components/step/step.component";
import { DataSummaryComponent } from "../../../../components/credit-analyst-data/data-summary/data-summary.component";
import { DataPrescreeningKonsumenComponent } from "../../../../components/credit-analyst-data/data-prescreening-konsumen/data-prescreening-konsumen.component";
import { DataMatchingKendaraanComponent } from "../../../../components/credit-analyst-data/data-matching-kendaraan/data-matching-kendaraan.component";
import { DataDetailPengajuanComponent } from "../../../../components/credit-analyst-data/data-detail-pengajuan/data-detail-pengajuan.component";
import { ButtonActionFooterComponent } from "../../../../components/credit-analyst-data/button-action-footer/button-action-footer.component";
import { DataMetaComponent } from "../../../../components/data-meta/data-meta.component";
import { IBottomButtonConfig } from '../../../../components/credit-analyst-data/button-action-footer/button-button-config.interface';

@Component({
  selector: 'app-credit-analyst-review',
  standalone: true,
  imports: [TitleHeaderComponent, CommonModule, StepComponent, DataSummaryComponent, DataPrescreeningKonsumenComponent, DataMatchingKendaraanComponent, DataDetailPengajuanComponent, ButtonActionFooterComponent, DataMetaComponent],
  templateUrl: './credit-analyst-review.component.html',
  styleUrl: './credit-analyst-review.component.scss'
})
export class CreditAnalystReviewComponent {

  loadingStep = false;
  activeStep = 0;
  activeStepId = 1;

  Step = {
    Summary: 1,
    PreScreeningKonsumen: 2,
    MatchingKendaraan: 3,
    DetailPengajuan: 4,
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
    label: 'Pre-Screening Konsumen',
    icon: 'assets/icons/prescreening-konsumen-icon.svg',
    icon_active: 'assets/icons/prescreening-konsumen-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  },
  {
    id: 3,
    label: 'Matching Kendaraan',
    icon: 'assets/icons/matching-kendaraan-icon.svg',
    icon_active: 'assets/icons/matching-kendaraan-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  },
  {
    id: 4,
    label: 'Detail Pengajuan',
    icon: 'assets/icons/detail-pengajuan-icon.svg',
    icon_active: 'assets/icons/detail-pengajuan-icon.svg',
    active: false,
    loaded: false,
    carCondition: 'all'
  }]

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

  handleActivatedStep(step: any) {
    this.activeStep = step;
    this.activeStepId = this.steps[step].id;
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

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
