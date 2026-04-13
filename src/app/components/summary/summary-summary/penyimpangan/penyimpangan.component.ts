import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-penyimpangan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './penyimpangan.component.html',
  styleUrl: './penyimpangan.component.scss'
})
export class PenyimpanganComponent {
  @Input() data:any;

  hasPenyimpangan: boolean;
  hasPenyimpanganTambahan: boolean;

  constructor(){
    this.hasPenyimpangan = true;
    this.hasPenyimpanganTambahan = true;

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
      penyimpanganTambahan: [
        {
          deviationLevel: 'BM',
          description: 'Rumah konsumen tidak memiliki lahan parkir, tetapi didekat rumahnya ada lahan umum yang dijadikan lahan parkir'
        }
      ],
    }
  }

}
