import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { SummaryKonsumenComponent } from "../../../components/summary/summary-konsumen/summary-konsumen.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inquiry-konsumen',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, KonsumenInfoComponent, SummaryKonsumenComponent],
  templateUrl: './inquiry-konsumen.component.html',
  styleUrl: './inquiry-konsumen.component.scss'
})
export class InquiryKonsumenComponent {
  @Input() isLoading:boolean;
  @Input() data:any;

  constructor(){
    this.isLoading = false;
    this.data = {};
  }

}
