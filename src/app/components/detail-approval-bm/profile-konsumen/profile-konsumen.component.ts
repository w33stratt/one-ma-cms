import { Component } from '@angular/core';
import { DataKonsumenComponent } from './data-konsumen/data-konsumen.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DataPekerjaanComponent } from './data-pekerjaan/data-pekerjaan.component';
import { DataSummaryPefindoComponent } from './data-summary-pefindo/data-summary-pefindo.component';
import { DataHistoryRoComponent } from './data-history-ro/data-history-ro.component';
import { DataPengajuanKreditComponent } from './data-pengajuan-kredit/data-pengajuan-kredit.component';
import { DataPenghasilanPengeluaranComponent } from './data-penghasilan-pengeluaran/data-penghasilan-pengeluaran.component';

@Component({
  selector: 'app-profile-konsumen',
  imports: [DataKonsumenComponent, FontAwesomeModule, DataPekerjaanComponent, DataSummaryPefindoComponent, DataHistoryRoComponent, DataPengajuanKreditComponent, DataPenghasilanPengeluaranComponent],
  templateUrl: './profile-konsumen.component.html',
  styleUrl: './profile-konsumen.component.scss'
})
export class ProfileKonsumenComponent {
  profileKonsumen = [
    { title: 'Data Konsumen' },
    { title: 'Data Pekerjaan' },
    { title: 'Summary Pefindo' },
    { title: 'History RO (BCA Finance)' },
    { title: 'Data Pengajuan Kredit' },
    { title: 'Data Penghasilan & Pengeluaran' }
  ];

}
