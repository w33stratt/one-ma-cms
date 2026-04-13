import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { PrescreeningWatchlistKendaraanComponent } from "../../prescreening/prescreening-watchlist-kendaraan/prescreening-watchlist-kendaraan.component";
import { PrescreeningAssetRegistryComponent } from "../../prescreening/prescreening-asset-registry/prescreening-asset-registry.component";
import { PrescreeningMSurveyKendaraanComponent } from "../../prescreening/prescreening-m-survey-kendaraan/prescreening-m-survey-kendaraan.component";
import { PrescreeningSigmaApprovaComponent } from "../../prescreening/prescreening-sigma-approva/prescreening-sigma-approva.component";
import { PrescreeningSigmaFinancoreComponent } from "../../prescreening/prescreening-sigma-financore/prescreening-sigma-financore.component";
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";
import { ImgLoadingComponent } from "../../img-loading/img-loading.component";
import { CheckerFieldComponent } from "../../checker-field/checker-field.component";

@Component({
  selector: 'app-data-matching-kendaraan',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, PrescreeningWatchlistKendaraanComponent, PrescreeningAssetRegistryComponent, PrescreeningMSurveyKendaraanComponent, PrescreeningSigmaApprovaComponent, PrescreeningSigmaFinancoreComponent, DocumentPreviewComponent, ImgLoadingComponent, CheckerFieldComponent],
  templateUrl: './data-matching-kendaraan.component.html',
  styleUrl: './data-matching-kendaraan.component.scss'
})
export class DataMatchingKendaraanComponent {
  @Input() dataLoading:boolean;
  @Input() data: any;
  
  loadingDoc: boolean;

  constructor(){
    this.dataLoading = false;
    this.loadingDoc = false;
    this.data = {
      dealer : {
        nameDealer : "JMD - Jasper Mobilindo"
      },
      bpkb: {
        nomorBPKB: "GI7000T7",
        nomorPolisi: "B 1238 AC",
        nomorMesin: "TR0865-AS658394-000003"
      },
      stnk: {
        merk: "Lexus",
        model: "Rx",
        type: "200T",
        namaKomersial: "-",
        tahunKendaraan: "2018",
        peruntukanKendaraan: "Personal",
        tujuanPenggunaanKendaraan: "Non Produktif",
        warna: "Hitam",
        ordometer: "46.834 KM",
        cc: "2800",
        fuel: "Diesel",
        jenisMobil: "Mobil Penumpang",
        bpkbAtasNama: "Ema",
        nik: "21306956000085761",
        hubunganDenganKonsumen: "Adik Ipar"
      },
      loan: {
        indikatifMarketPlace: "Rp 209.000.000 - Rp 450.000.000",
        percentDP: "10",
        nominalDP: "Rp 53.770.000"
      }
    }
  }
}
