import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { SummaryPenyimpanganComponent } from "../../../components/summary/summary-penyimpangan/summary-penyimpangan.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inquiry-penyimpangan',
  standalone: true,
  imports: [CardPlaceholderComponent, KonsumenInfoComponent, SummaryPenyimpanganComponent, CommonModule],
  templateUrl: './inquiry-penyimpangan.component.html',
  styleUrl: './inquiry-penyimpangan.component.scss'
})
export class InquiryPenyimpanganComponent {
  @Input() isLoading:boolean;
  @Input() data:any;

  constructor(){
    this.isLoading = false;
    this.data = {};
  }
}
