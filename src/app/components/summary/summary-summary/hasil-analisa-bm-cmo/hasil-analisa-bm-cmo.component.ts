import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DocumentPreviewComponent } from "../../../document-preview/document-preview.component";
import { ImgLoadingComponent } from "../../../img-loading/img-loading.component";

@Component({
  selector: 'app-hasil-analisa-bm-cmo',
  standalone: true,
  imports: [CommonModule, DocumentPreviewComponent, ImgLoadingComponent],
  templateUrl: './hasil-analisa-bm-cmo.component.html',
  styleUrl: './hasil-analisa-bm-cmo.component.scss'
})
export class HasilAnalisaBmCmoComponent {
  @Input() data:any;
  @Input() loadingDoc: boolean;

  constructor(){
    this.loadingDoc = false;
    this.data = {
      analisaBM : "Hasil survey, YBS memiliki UMKM Pisang Goreng Anget Anget dengan 5 cabang. Usaha YBS sudah berjalan 10 tahun (mulai tahun 2015 dan terlampir SIUP). Tempat usaha berada di wilayah strategis dan cukup ramai pembeli. Berdasarkan kwitansi penjual hasil penjualan yang dilihat CMO, pendapatan YBS paling rendah di angka belasan juta dan tertinggi sebesar 40jt-an keatas (terlampir kwitansi penjualan). Modal Usaha YBS biasanya harus membeli bahan baku pisang dengan harga Rp 10.000/sisir. YBS biasanya membeli bahan baku sebanyak 1800 sisir atau lebih per bulan (Rp 10.000 x 1800 sisir pisang = Rp. 18.000.000/bulan).",
      keteranganCMO : "Rumah konsumen tidak memiliki lahan parkir, tetapi didekat rumahnya ada lahan umum yang dijadikan lahan parkir",
      analisaCA : " Pengajuan DIREKOMENDASIKAN untuk diberikan fasilitas pembiayaan dengan pokok hutang Rp 537.000.000 dan tenor 48 bulan"
    }
  }

}
