import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { CommonModule } from '@angular/common';
import { SummaryCollateralComponent } from "../../../components/summary/summary-collateral/summary-collateral.component";

@Component({
  selector: 'app-inquiry-collateral',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, CommonModule, SummaryCollateralComponent],
  templateUrl: './inquiry-collateral.component.html',
  styleUrl: './inquiry-collateral.component.scss'
})
export class InquiryCollateralComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  constructor() {
    this.isLoading = false;
  }

}
