import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

type DetailPrescreeningType = 'desc' | 'kyc' | 'watchlist';

@Component({
  selector: 'app-prescreening-modal-detail',
  imports: [CommonModule],
  templateUrl: './prescreening-modal-detail.component.html',
  styleUrl: './prescreening-modal-detail.component.scss'
})
export class PrescreeningModalDetailComponent {
  @Input() data: any;
  @Input() type: DetailPrescreeningType = 'kyc';
  title: string = 'Detail';
  icon = '';
  isChecker: boolean = false;

  constructor(
    public bsModalRef: BsModalRef,
  ) {
  }

  checkStatus(value: boolean | string | undefined): string {
    if (value === true || value === 'MATCH') {
      return '../assets/icons/check.svg';
    }
    if (value === false || value === 'NOT_MATCH') {
      return '../assets/icons/ceklis.svg';
    }
    return '../assets/icons/status-warning.svg';
  }


  close(): void {
    this.bsModalRef.hide();
  }
}
