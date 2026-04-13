import { Component, Input } from '@angular/core';
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";
import { DisplayDataComponent } from "../../display-data/display-data.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-summary-fap',
  standalone: true,
  imports: [DocumentPreviewComponent, DisplayDataComponent, CommonModule],
  templateUrl: './summary-fap.component.html',
  styleUrl: './summary-fap.component.scss'
})
export class SummaryFapComponent {
  @Input() data: any;
  @Input() isLoading: boolean = false;

  fapDocLoading: boolean;

  constructor() {
    this.fapDocLoading = false;
    this.data = {
      konsumen: {
        tujuanPembiayaan: 'Lainnya',
        tujuanPembiayaanLainnya: 'Kebutuhan Operasional Perusahaan',
        namaIbuKandung: 'Rere',
        namaSID: 'Akhmad Fandhy Akhbar',
        alamatUtamaKTP: 'Ya',
        email: 'achmadfandhy@gmail.com',
      }, alamat: {
        alamat: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12270',
        kodePos: '12270',
        provinsi: 'DKI Jakarta',
        kabupaten: 'Jakarta Selatan',
        kecamatan: 'Pasanggrahan',
        kelurahan: 'Petukangan Selatan',
      },
      lainnya: {
        statusRumah: 'Milik Sendiri',
        lamaTinggal: '5 Tahun, 10 Bulan',
        jumlahPertanggungan: '4 Orang',
      },
      kontak: {
        listNoTelp: [
          { nomor: '021-12345678', extension: '123', nomorWhatsapp: 'N' },
          { nomor: '021-87654321', extension: '456', nomorWhatsapp: 'Y' }
        ],
        listNoHp: [
          { nomor: '08123456789', extension: '789', nomorWhatsapp: 'Y' },
          { nomor: '08234567890', extension: '890', nomorWhatsapp: 'N' }
        ],
      },
      alamatMail: {
        alamat: 'Jl. Tebet Raya No.64, RT.6/RW.8, Tebet Barat., Kec. Tebet Barat, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12760',
        kodePos: '12760',
        provinsi: 'DKI Jakarta',
        kabupaten: 'Jakarta Selatan',
        kecamatan: 'Tebet Barat',
        kelurahan: 'Tebet Barat',
      },
      addressType: 'Tidak Sama',
    }
  }
}
