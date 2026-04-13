import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { DisplayDataComponent } from "../../display-data/display-data.component";
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";

@Component({
  selector: 'app-summary-collateral',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, DisplayDataComponent, DocumentPreviewComponent],
  templateUrl: './summary-collateral.component.html',
  styleUrl: './summary-collateral.component.scss'
})
export class SummaryCollateralComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  isNewCar: boolean;

  constructor() {
    this.isLoading = false;
    this.isNewCar = false;
    this.data = {
      dealerMain: '',
      dealerBranch: '',
      dealerAlamat: '',
      dealerKota: '',
      dealerAtpm: '',
      brand:'',
      model:'',
      type:'',
      type2:'',
      tahun:'',
      jenisMobil:'',
      purpose:'',
      tujuanPenggunaan:'',
      bpkbWarna:'',
      odoMeter:'',
      cc:'',
      fuel:'',
      bpkbNamaKepemilikan:'',
      nomorIdentitas:'',
      atasNamaKonsumen:true,
      nomorIdentitasDebitur:'',
      hubunganDenganDebitur:''
    };
  }
}
