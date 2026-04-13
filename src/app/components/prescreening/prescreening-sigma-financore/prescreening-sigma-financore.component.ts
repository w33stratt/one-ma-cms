import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { SigmaFinancoreModalComponent } from '../sigma-financore-modal/sigma-financore-modal.component';

@Component({
  selector: 'app-prescreening-sigma-financore',
  standalone: true,
  imports: [CommonModule, PrescreeningStatusComponent],
  templateUrl: './prescreening-sigma-financore.component.html',
  styleUrl: './prescreening-sigma-financore.component.scss'
})
export class PrescreeningSigmaFinancoreComponent {
  @Input() data: any;
  modalRef?: BsModalRef;

  constructor(
    private readonly modalService: BsModalService
  ) {
    this.data = {
      sigmaFinancore: {
        status: 'DONE',
        passed: false,
        reason: 'Ditemukan',
        noKontrak: "100000007457834",
        appId: "APP123456789",
        keterangan: 'Kendaraan memiliki pengajuan yang berlangsung di BCAF',
        statusBpkb: 'Borrow',
        alasan: 'Proses BBN'
      }
    }
  }

  openDetail(): void {
    const modalConfig: ModalOptions<SigmaFinancoreModalComponent> = {
      initialState: { sigmaFinancore: this.data?.sigmaFinancore },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(SigmaFinancoreModalComponent, modalConfig);
  }
}
