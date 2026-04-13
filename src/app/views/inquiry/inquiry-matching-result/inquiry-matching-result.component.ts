import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { SummaryMatchingResultComponent } from "../../../components/summary/summary-matching-result/summary-matching-result.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inquiry-matching-result',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, SummaryMatchingResultComponent, CommonModule],
  templateUrl: './inquiry-matching-result.component.html',
  styleUrl: './inquiry-matching-result.component.scss'
})
export class InquiryMatchingResultComponent {
  @Input() isLoading: boolean;
  @Input() data:any;

  constructor(){
    this.isLoading = false;
    this.data = {};
  }
}
