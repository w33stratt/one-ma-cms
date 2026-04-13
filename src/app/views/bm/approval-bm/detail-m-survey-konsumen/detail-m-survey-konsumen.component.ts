import { Component, inject, OnInit } from '@angular/core';
import { TitleHeaderComponent } from '../../../../components/title-header/title-header.component';
import { ActivatedRoute } from '@angular/router';
import { DisplayDataComponent } from '../../../../components/display-data/display-data.component';
import { CommonModule } from '@angular/common';
import { DocumentPreviewComponent } from '../../../../components/document-preview/document-preview.component';
import { DocumentDeletedComponent } from '../../../../components/document-deleted/document-deleted.component';
import { ImgLoadingComponent } from '../../../../components/img-loading/img-loading.component';

@Component({
  selector: 'app-detail-m-survey-konsumen',
  imports: [TitleHeaderComponent, DisplayDataComponent, CommonModule, DocumentPreviewComponent, DocumentDeletedComponent, ImgLoadingComponent],
  templateUrl: './detail-m-survey-konsumen.component.html',
  styleUrl: './detail-m-survey-konsumen.component.scss'
})
export class DetailMSurveyKonsumenComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  backLink: string = '/';
  appId: string = '';

  // Data dummy
  sfSurvey = { mid: 'Febri Febriansyah', komentar: 'Febri', statusApproval: 'Disetujui', namaCMO: 'CMO Bank BC' };
  dataKonsumen = {
    nik: '5647758920786500',
    namaKonsuen: 'Achmad Fandhy Akhbar',
    ttl: 'Bandung, 20 September 1991',
    notlp: '086767504366',
    namaPasangan: 'Niki Zef',
    namaibu: 'Rere',
    jumlahTanggungan: '2',
    alamataRumah: 'Jl. Ciledug Raya No.47, RT.2/RW.4, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta'
  };
  dataUsaha = { namaUsaha: 'Pisang Goreng Anget-Anget', alamatUsaha: 'Jl. Radio dalam, no. 18, Gandaria Utara, Kec. Kebayoran Baru, Jakarta Selatan, DKI Jakarta' };
  dataKendaraan = { merk: 'Lexus RX 200T', dealer: 'Auto High' };
  informasiKonsumen = { konfirmasiData: 'Tersambung', tujuanPenggunaan: 'Pribadi' };
  deskripsiKendaraan = { mengetahuiPlat: "Ya", mengetahuiMerk: "Ya", mengetahuiWarna: "Ya", mengetahuiTahun: "Ya", tanggapanSurvei: "Sangat Kooperatif/Berlebihan" };
  angsuranLain = { totalPenghasilan: 'Rp 30.000.000', angsuranLain: "Ada", jenisKredit: "Kartu Kredit", totalAngsuran: 'Rp 5.000.000' };
  dataNarsum1 = {
    namaNarsum: 'Ridho', pihakVerif: 'Tetangga', lamaKonsumen: 'Lebih dari 2 s/d 3 tahun', pekerjaanCalon: 'Karyawan', pekerjaanPasangan: 'Profesional', kepemilikanMobil: 'Tidak ada', karakterKonsumen: 'Dikenal baik', statusRumah: 'Milik sendiri', hargaTanah: 'Rp 2.000.000'
  };
  dataNarsum2 = {
    namaNarsum: 'Ridho', pihakVerif: 'Tetangga', lamaKonsumen: 'Lebih dari 2 s/d 3 tahun', pekerjaanCalon: 'Karyawan', pekerjaanPasangan: 'Profesional', kepemilikanMobil: 'Tidak ada', karakterKonsumen: 'Dikenal baik', statusRumah: 'Milik sendiri', hargaTanah: 'Rp 2.000.000'
  };
  dataFotoRumah = { approval: 'Approved', komentar: 'Konsumen layak di approve' };

  // Dummy documents
  doc = {
    KTP: { file: '', isDeleted: false },
    selefieKTP: { file: '', isDeleted: false },
    rumah1: { file: '', isDeleted: false },
    rumah2: { file: '', isDeleted: false },
    jalanRumah1: { file: '', isDeleted: false },
    jalanRumah2: { file: '', isDeleted: false },
  };

  loadingDoc = {
    KTP: false,
    selefieKTP: false,
    rumah1: false,
    rumah2: false,
    jalanRumah1: false,
    jalanRumah2: false,
  };

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('appid') || '';
    if (this.appId) {
      this.backLink = `/list-approval/detail-approval-bm/${this.appId}`;
    }
  }
}
