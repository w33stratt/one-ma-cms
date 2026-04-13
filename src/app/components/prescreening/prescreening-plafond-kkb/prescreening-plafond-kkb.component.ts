import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PlafondModalComponent } from '../../../views/bm/approval-bm/prescreening/plafond-modal/plafond-modal.component';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-prescreening-plafond-kkb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prescreening-plafond-kkb.component.html',
  styleUrl: './prescreening-plafond-kkb.component.scss'
})
export class PrescreeningPlafondKkbComponent {
  @Input() data: any;
  fetchingDetail: boolean;
  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    this.fetchingDetail = false;
    this.data = {
      status: 'DONE',
      plafondStatus: true
    }
  }

  openDetail(): void {
    const modalConfig: ModalOptions<PlafondModalComponent> = {
      initialState: {

      },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(PlafondModalComponent, modalConfig);
  }
}
