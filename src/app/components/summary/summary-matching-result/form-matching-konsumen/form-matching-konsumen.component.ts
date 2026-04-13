import { Component, Input, OnInit } from '@angular/core';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { DisplayDataComponent } from "../../../display-data/display-data.component";
import { CommonModule } from '@angular/common';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-form-matching-konsumen',
  standalone: true,
  imports: [FaIconComponent, DisplayDataComponent, CommonModule],
  templateUrl: './form-matching-konsumen.component.html',
  styleUrl: './form-matching-konsumen.component.scss'
})
export class FormMatchingKonsumenComponent implements OnInit {
  @Input() title:string = 'Konsumen';
  @Input() data:any;
  @Input() isPenjaminSummary = false;
  @Input() from: any;

  titleId = 'Konsumen';

  fa = { faChevronRight }

  constructor(){
    this.data = {
      namaKonsumen: 'Achmad Fandhy Akhbar',
      isPickedBySistem: true,
      nomorIdentitas: '3673011607930005',
      tanggalLahir: '20 Sept 2025',
      matchType: 'Existing',
      customerId: '0000059538',
      dataId: '7001965',
      tempatLahir: 'Bandung',
      npwp: '774327489498000071',
      namaGadisIbuKandung: 'Rere',
      alamat: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12270',
      kodePos: '12270',
      provinsi: 'DKI Jakarta',
      kabupaten: 'Jakarta Selatan',
      kecamatan: 'Pasanggrahan',
      kelurahan: 'Petukangan Selatan',
      cabangMarketing: 'Arteri Pondok Indah',
      tanggalInisiasi: '10 Oktober 2024'
    };
  }

  ngOnInit() {
    this.titleId = this.from + '-' + this.title?.split(' ').join('');
  }

  toggleMatchDetail(id:any) {
    const container = document.getElementById(id);
    container?.classList.toggle('show');
    const btn = container?.querySelector('.match-detail-btn-konsumen');
    btn?.classList.toggle('show');
  }
}
