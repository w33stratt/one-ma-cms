import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DisplayDataComponent } from '../../display-data/display-data.component';

@Component({
  selector: 'app-summary-general',
  standalone: true,
  imports: [CommonModule, DisplayDataComponent],
  templateUrl: './summary-general.component.html',
  styleUrl: './summary-general.component.scss'
})
export class SummaryGeneralComponent {
  @Input() isLoading: false;
  @Input() data: any;

  loadingDoc: boolean;

  constructor() {
    this.isLoading = false;
    this.loadingDoc = false;
    this.data = {
      dataVerification: true,
      dataGeneral: {
        segmentasi: 'HNWI',
        membership: 'Solitaire',
        lamaMembership: '5 Tahun',
        jenisDebitur: 'Korporasi',
        plafondBca: '20 Miliyar',
        jenisCluster: 'A',
      }
    };
  }
}
