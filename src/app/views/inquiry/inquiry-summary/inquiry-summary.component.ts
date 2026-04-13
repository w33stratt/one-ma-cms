import { Component } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { CommonModule } from '@angular/common';
import { SummarySummaryComponent } from "../../../components/summary/summary-summary/summary-summary.component";

@Component({
  selector: 'app-inquiry-summary',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, CommonModule, CommonModule, SummarySummaryComponent],
  templateUrl: './inquiry-summary.component.html',
  styleUrl: './inquiry-summary.component.scss'
})
export class InquirySummaryComponent {
  isLoading: boolean;

  constructor() {
    this.isLoading = false;
  }
}
