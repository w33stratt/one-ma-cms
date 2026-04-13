import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { SummaryLoanDataComponent } from "../../../components/summary/summary-loan-data/summary-loan-data.component";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-inquiry-loan-data',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, SummaryLoanDataComponent, CommonModule],
  templateUrl: './inquiry-loan-data.component.html',
  styleUrl: './inquiry-loan-data.component.scss'
})
export class InquiryLoanDataComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  constructor() {
    this.isLoading = false;
  }
}
