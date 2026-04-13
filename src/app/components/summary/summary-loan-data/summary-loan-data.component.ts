import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { DisplayDataComponent } from "../../display-data/display-data.component";
import { TabsetComponent } from "ngx-bootstrap/tabs";
import { TabDirective } from "ngx-bootstrap/tabs";
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";

@Component({
  selector: 'app-summary-loan-data',
  standalone: true,
  imports: [CommonModule, DisplayDataComponent, TabsetComponent, TabDirective, DocumentPreviewComponent],
  templateUrl: './summary-loan-data.component.html',
  styleUrl: './summary-loan-data.component.scss'
})
export class SummaryLoanDataComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  constructor() {
    this.isLoading = false;
    this.data = {
      packet: '',
      paketDp: '',
      tenor: '',
      otr: '',
      uangMukaPersen: '',
      uangMuka: '',
      residual: '',
      osphSistem: '',
      osphManual: '',
      calculationResult: {
        JumlahPokokPinjaman: '',
        JumlahHutang: '',
        PremiAsuransi: '',
        AdminInsCar: '',
        JumlahAsuransiJiwa: '',
        AdminInsLife: '',
        TotalInsuranceOther: '',
        TotalInterest: '',
        RoundedInstallment: '',
        AngsuranPerbulan: '',
        AngsuranPerbulan2: '',
        FirstPayment: '',
        BiayaProses: '',
      },
      loanType: '',
      flatRate: '',
      effectiveRate: '',
      biayaAdmin: '',
      paymentTypeBiayaAdmin: '',
      provisiPersen: '',
      biayaProvisi: '',
      paymentTypeProvisi: '',
      detailCarInsurance: {
        length: 3,
      },
      masterDetailCarInsurance: {
        typeAsuransi: '',
        perluasan: '',
        percentDeduction: '',
        nominalDeduction: '',
        paymentType: '',
      },
      shownCarInsurance: [
        {
          typeAsuransi: '',
          perluasan: '',
          percentDeduction: '',
          nominalDeduction: '',
          paymentType: '',
          deleted: false,
        },
        {
          typeAsuransi: '',
          perluasan: '',
          percentDeduction: '',
          nominalDeduction: '',
          paymentType: '',
          deleted: false,
        },
        {
          typeAsuransi: '',
          perluasan: '',
          percentDeduction: '',
          nominalDeduction: '',
          paymentType: '',
          deleted: false,
        }
      ],
      coverMundur: true,
      detailCoverMundur: {
        periodeStart: '',
        periodeEnd: ''
      },
      perusahaanAsuransiJiwa: '',
      cabangPerusahaanAsuransiJiwa: '',
      otherInsurances: [
        {
          code: '',
          company: '',
          pertanggungan: '',
          tenor: '',
          paymentType: '0', // 0 for Prepaid, 1 for On Loan
        }
      ],
      otherFees: [
        {
          amount: '',
          paymentType: '0', // 0 for Prepaid, 1 for On Loan
        }
      ],
    }
  }
}