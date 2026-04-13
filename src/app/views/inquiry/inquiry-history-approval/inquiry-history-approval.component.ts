import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { CommonModule } from '@angular/common';
import { SummaryHistoryApprovalComponent } from "../../../components/summary/summary-history-approval/summary-history-approval.component";

@Component({
  selector: 'app-inquiry-history-approval',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, CommonModule, SummaryHistoryApprovalComponent],
  templateUrl: './inquiry-history-approval.component.html',
  styleUrl: './inquiry-history-approval.component.scss'
})
export class InquiryHistoryApprovalComponent {
  @Input() isLoading:boolean;

  constructor(){
    this.isLoading = false;
  }
}
