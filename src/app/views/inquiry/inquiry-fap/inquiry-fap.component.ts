import { Component, Input, input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { SummaryFapComponent } from "../../../components/summary/summary-fap/summary-fap.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inquiry-fap',
  standalone: true,
  imports: [CommonModule, CardPlaceholderComponent, KonsumenInfoComponent, SummaryFapComponent],
  templateUrl: './inquiry-fap.component.html',
  styleUrl: './inquiry-fap.component.scss'
})
export class InquiryFapComponent {
  @Input() isLoading = false;
}
