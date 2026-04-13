import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { SummaryEcnPenjaminComponent } from "../../../components/summary/summary-ecn-penjamin/summary-ecn-penjamin.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inquiry-ecn-penjamin',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, SummaryEcnPenjaminComponent, CommonModule],
  templateUrl: './inquiry-ecn-penjamin.component.html',
  styleUrl: './inquiry-ecn-penjamin.component.scss'
})
export class InquiryEcnPenjaminComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  constructor() {
    this.isLoading = false;
  }

}
