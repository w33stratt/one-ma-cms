import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";
import { ImgLoadingComponent } from "../../img-loading/img-loading.component";
import { DisplayDataComponent } from "../../display-data/display-data.component";

@Component({
  selector: 'app-summary-konsumen',
  standalone: true,
  imports: [DocumentPreviewComponent, ImgLoadingComponent, DisplayDataComponent, CommonModule],
  templateUrl: './summary-konsumen.component.html',
  styleUrl: './summary-konsumen.component.scss'
})
export class SummaryKonsumenComponent {
  @Input() isLoading: false;
  @Input() data: any;

  loadingDoc: boolean;

  constructor() {
    this.isLoading = false;
    this.loadingDoc = false;
    this.data = {
      dataVerification: true,
      konsumen: {
        nama: '',
        namaTanpaGelar: '',
        nomorIdentitas: '',
        npwpNomor: '',
        npwpMilik: '',
        pendidikan: 'S1',
        sandiLahirDesc: '',
        tempatLahirLuarNegeri: '',
        tempatLahir: '',
        sandiLahir: '',
        negaraLahir: '',
        tanggalLahir: '',
        jenisKelamin: '',
        statusPernikahan: '',
        alamat: '',
        kodePos: '',
        provinsi: '',
        kabupaten: '',
        kecamatan: '',
        kelurahan: '',
        sandiDatiDesc: '',
        agamaName: '',
        statusPerkawinan: '',
        email: '',
        extension: '',
        noHp: '',
        pekerjaan: {
          tipeDokumen: 'SIUP',
          namaPekerjaan: '',
          umkm: true,
          lamaTahunBekerja: '',
          lamaBulanBekerja: '',
          namaEkonomi: '',
          haveOfficeAddress: true,
          namaPerusahaan: '',
          jabatanProfesi: '',
          tahunPerusahaanDidirikan: '',
          jenisUsaha: '',
          deskripsiPekerjaan: '',
          totalPenghasilan: '',
          alamat: '',
          kodePos: '',
          kabupaten: '',
          nomorTelepon: ''
        }
      },
      havePasangan: true,
      pasangan: {
        identityType: '',
        nama: '',
        namaTanpaGelar: '',
        nomorIdentitas: '',
        tempatLahirLuarNegeri: '',
        negaraLahir: '',
        tempatLahir: '',
        tanggalLahir: '',
        jenisKelamin: '',
        alamat: '',
        kodePos: '',
        provinsi: '',
        kabupaten: '',
        kecamatan: '',
        kelurahan: '',
        agamaName: '',
        email: '',
        extension: '',
        noHp: '',
        pekerjaan: {
          namaPekerjaan:'',
          lamaTahunBekerja:'',
          lamaBulanBekerja:'',
          namaPerusahaan:'',
          jabatanProfesi:'',
          tahunPerusahaanDidirikan:'',
          jenisUsaha:'',
          deskripsiPekerjaan:'',
          totalPenghasilan:'',
          haveOfficeAddress: true,
          alamat:'',
          kodePos:'',
          kabupaten:'',
          nomorTelepon:''
        }
      },
      pengajuanPemohonTunggal: 'Ya',
      dpPercent: '',
      purpose: '',
      loanType: '',
      kk: {
        noRekening: '',
        rekeningAtasNama: '',
        pembayaran: '',
        totalMutasiDebit: '',
        totalMutasiKredit: '',
        saldoMengendap: '',
        autodebetRekeningLain: true,
        noRekeningAutodebet: '',
        namaAutodebet: '',
        nikAutodebet: ''
      },
      statusRumah: '',
      luasTanah: '',
      luasBangunan: ''
    };
  }

}
