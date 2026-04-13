import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { AnalisaPopupComponent } from '../../../views/bm/approval-bm/prescreening/analisa-popup/analisa-popup.component';

@Component({
  selector: 'app-prescreening-analisa-lima-c',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prescreening-analisa-lima-c.component.html',
  styleUrl: './prescreening-analisa-lima-c.component.scss'
})
export class PrescreeningAnalisaLimaCComponent {
  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) { }

  openDetail(): void {
    const modalConfig: ModalOptions<AnalisaPopupComponent> = {
      initialState: {

      },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(AnalisaPopupComponent, modalConfig);
  }
}
