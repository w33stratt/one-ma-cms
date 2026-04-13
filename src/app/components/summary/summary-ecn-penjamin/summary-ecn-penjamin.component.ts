import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DisplayDataComponent } from "../../display-data/display-data.component";
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";
import { ImgLoadingComponent } from "../../img-loading/img-loading.component";

@Component({
  selector: 'app-summary-ecn-penjamin',
  standalone: true,
  imports: [CommonModule, DisplayDataComponent, DocumentPreviewComponent, ImgLoadingComponent],
  templateUrl: './summary-ecn-penjamin.component.html',
  styleUrl: './summary-ecn-penjamin.component.scss'
})
export class SummaryEcnPenjaminComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  loadingDoc: boolean;

  constructor() {
    this.isLoading = false;
    this.loadingDoc = false;
    this.data = {
      nama: 'Hani Putri',
      hubunganDenganKonsumen: 'Adik',
      alamat: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12270',
      kodePos: '12270',
      kabupaten: 'Jakarta Selatan',
      extension: '0867',
      nomor: '67504366',
      penjamin: {
        nama: 'Rori Maulana',
        namaTanpaGelar: 'Rori Maulana',
        nomorIdentitas: '6472364236991691',
        tempatLahir: 'Jakarta',
        tanggalLahir: '2 Maret 1996',
        jenisKelamin: 'Laki-laki',
        alamat: {
          alamat: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12270',
          kodePos: '12270',
          provinsi: 'DKI Jakarta',
          kabupaten: 'Jakarta Selatan',
          kecamatan: 'Pesanggrahan',
          kelurahan: 'Petukangan Selatan',
          statusPerkawinan: 'Married',
        },
        pekerjaan: 'Software Engineer',
        agamaName: 'Islam',
        hubunganDenganKonsumen: 'Adik',
        statusPerkawinan: 'Married',
      },
      penjaminPasangan: {
        nama: 'Siti Aisyah',
        namaTanpaGelar: 'Siti Aisyah',
        nomorIdentitas: '34723642369910002',
        tempatLahir: 'Jakarta',
        tanggalLahir: '24 Juni 2025',
        jenisKelamin: 'Perempuan',
        alamat: {
          alamat: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12270',
          kodePos: '12270',
          provinsi: 'DKI Jakarta',
          kabupaten: 'Jakarta Selatan',
          kecamatan: 'Pesanggrahan',
          kelurahan: 'Petukangan Selatan',
        },
        pekerjaan: 'Karyawan Swasta',
        agamaName: 'Islam',
      }
    };
  }

}
