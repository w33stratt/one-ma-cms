import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-summary-penyimpangan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary-penyimpangan.component.html',
  styleUrl: './summary-penyimpangan.component.scss'
})
export class SummaryPenyimpanganComponent {
  @Input() isLoading:boolean;
  @Input() data:any;

  hasPenyimpangan: boolean;
  hasPenyimpanganLainnya: boolean;

  constructor(){
    this.isLoading = false;
    this.hasPenyimpangan = true;
    this.hasPenyimpanganLainnya = true;
    this.data = {
      penyimpangan : [
        {
          description: 'BM - Refund/discount premi asuransi  TLO Dealer : 5% dan konsumen : 10% untuk kondisi Mobil Baru. (Cluster ABC)',
          deviationCode: 'RKKB008'
        },
        {
          description: 'DD - Asuransi cover mundur konsumen refinancing, polis lama dari maskapai bukan rekanan BCAF dan sisa masa berlaku polis kurang dari sama dengan 6 bulan (Cluster B, Semi B)',
          deviationCode: 'R KKB030'
        }
      ],
      penyimpanganLainnya: [
        {
          deviationLevel: 'BM',
          description: 'Rumah konsumen tidak memiliki lahan parkir, tetapi didekat rumahnya ada lahan umum yang dijadikan lahan parkir'
        }
      ]
    };
  }

}
