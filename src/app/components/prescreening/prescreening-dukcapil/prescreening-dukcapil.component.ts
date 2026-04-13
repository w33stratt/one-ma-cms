import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { PrescreeningModalDetailComponent } from '../prescreening-modal-detail/prescreening-modal-detail.component';

@Component({
  selector: 'app-prescreening-dukcapil',
  standalone: true,
  imports: [CommonModule, PrescreeningStatusComponent],
  templateUrl: './prescreening-dukcapil.component.html',
  styleUrl: './prescreening-dukcapil.component.scss'
})
export class PrescreeningDukcapilComponent {
  @Input() data: any;
  @Input() isRecomendationBM = true;

  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    this.data = {
      ekyc: {
        status: 'DONE',
        passed: true
      },
      data: {
        konsumen: {
          nama: 'MATCH',
          nik: true,
          tanggalLahir: true,
          tempatLahir: true,
          alamat: true
        },
        pasangan: {
          nama: 'NOT_MATCH',
          nik: false,
          tanggalLahir: true,
          tempaLahir: true,
          alamat: true
        }
      }
    };
  }

  openDetail(): void {
    const modalConfig: ModalOptions<PrescreeningModalDetailComponent> = {
      initialState: {
        data: this.data?.data,
        type: 'kyc',
        title: 'Detail KYC'
      },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(PrescreeningModalDetailComponent, modalConfig);
  }



}
