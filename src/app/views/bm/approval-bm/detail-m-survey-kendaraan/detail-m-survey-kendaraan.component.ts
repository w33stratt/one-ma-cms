import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { TitleHeaderComponent } from '../../../../components/title-header/title-header.component';
import { DisplayDataComponent } from '../../../../components/display-data/display-data.component';
import { ActivatedRoute } from '@angular/router';
import { DocumentDeletedComponent } from '../../../../components/document-deleted/document-deleted.component';
import { DocumentPreviewComponent } from '../../../../components/document-preview/document-preview.component';
import { ImgLoadingComponent } from '../../../../components/img-loading/img-loading.component';

@Component({
  selector: 'app-detail-m-survey-kendaraan',
  imports: [CommonModule, TitleHeaderComponent, DisplayDataComponent, DocumentDeletedComponent, DocumentPreviewComponent, ImgLoadingComponent],
  templateUrl: './detail-m-survey-kendaraan.component.html',
  styleUrl: './detail-m-survey-kendaraan.component.scss'
})
export class DetailMSurveyKendaraanComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  backLink: string = '/';
  appId: string = '';

  penilainAkhir = { penilainAkhir: 'Layak' }
  infoSurveyKendaraan = {
    namaMaskapai: 'BCA Insurance', tanggalSurvey: '22 April 2024', jamSurvey: '14:00', statusSurvey: 'New', lokasiSurvey: 'Showroom Auto High', alamatSurvey: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta', keteranganTambahan: 'Mobil layak di asuransikan',
    jarakTempuh: '46.834 Km', kondisiMesin: 'Hidup', kondisiInterior: 'Baik', kondisiMobil: 'Baik', noRangka: 'Ya'
  }
  dataKendaraan = {
    merk: 'Lexus Rx 200T',
    noPolisi: 'AB 2709 TRR',
    tahun: '2016',
    noRangka: 'GD1RRVF858298352-7595',
    noMesin: '2AR-FE',
    warna: 'Hitam',
    transmisi: 'A/T',
    bahanBakar: 'Diesel',
  }

  suratKendaraan = [
    { name: 'STNK', isAvailable: true, note: 'Asli ada' },
    { name: 'BPKB', isAvailable: true, note: 'Asli ada' },
    { name: 'Blanko Kwitansi', isAvailable: true, note: 'Lengkap' },
    { name: 'Form faktur/Form A/Form C', isAvailable: true, note: 'Lengkap' },
    { name: 'FC KTP Pemilik Terakhir', isAvailable: true, note: 'Sesuai data' },
    { name: 'Surat Rubah Bentuk', isAvailable: false, note: 'Tidak tersedia' }
  ];

  kondisiKendaraanMandatory = [
    { name: 'Bemper', status: 'baik', note: 'test' },
    { name: 'Lampu besar', status: 'baik', note: 'test' },
    { name: 'Lampu sein', status: 'baik', note: 'test' },
    { name: 'Grill', status: 'baik', note: 'test' },
    { name: 'Kap mesin', status: 'baik', note: 'test' },
    { name: 'Spakbor', status: 'baik', note: 'test' },
    { name: 'Wiper', status: 'baik', note: 'test' },
    { name: 'Ban mobil utama', status: 'baik', note: 'test' },
    { name: 'Kaca spion', status: 'baik', note: 'test' },
    { name: 'Dop roda velg', status: 'baik', note: 'test' },
    { name: 'AC mobil', status: 'baik', note: 'test' },
    { name: 'Cat mobil', status: 'baik', note: 'test' },
    { name: 'Accu', status: 'baik', note: 'test' },
    { name: 'Jok mobil', status: 'baik', note: 'test' },
    { name: 'Ban serep', status: 'baik', note: 'test' },
    { name: 'Atap', status: 'baik', note: 'test' },
    { name: 'Dashboard', status: 'baik', note: 'test' },
  ];

  kondisiKendaraanOptional = [
    { name: 'Radio/tape/LCD', status: 'baik', note: 'test' },
    { name: 'Power window', status: 'baik', note: 'test' },
    { name: 'Alarm + remote', status: 'baik', note: 'test' },
    { name: 'Electric mirror', status: 'baik', note: 'test' },
    { name: 'Central lock', status: 'baik', note: 'test' },
    { name: 'Box/bak kayu/besi', status: 'modifikasi', note: 'test' },
  ];

  // Dummy documents
  doc = {
    kiriDepan: { file: '', isDeleted: false },
    speedometer: { file: '', isDeleted: false },
    kananDepan: { file: '', isDeleted: false },
    noRangka: { file: '', isDeleted: false },
    kiriBelakang: { file: '', isDeleted: false },
    noMesin: { file: '', isDeleted: false },
    kananBelakang: { file: '', isDeleted: false },
    stnk: { file: '', isDeleted: false },
    dashboard: { file: '', isDeleted: false },
    diagram: { file: '', isDeleted: false },
    interior: { file: '', isDeleted: false },
  };

  loadingDoc = {
    kiriDepan: false,
    speedometer: false,
    kananDepan: false,
    noRangka: false,
    kiriBelakang: false,
    noMesin: false,
    kananBelakang: false,
    stnk: false,
    dashboard: false,
    diagram: false,
    interior: false,
  };

  fotoMobil = {
    approvalBM: 'Approved',
    komentar: 'Kendaraan layak di approve'
  }

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('appid') || '';
    if (this.appId) {
      this.backLink = `/list-approval/detail-approval-bm/${this.appId}`;
    }
  }
}
