import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { SigmaApprovaModalComponent } from '../sigma-approva-modal/sigma-approva-modal.component';

@Component({
  selector: 'app-prescreening-sigma-approva',
  standalone: true,
  imports: [CommonModule, PrescreeningStatusComponent],
  templateUrl: './prescreening-sigma-approva.component.html',
  styleUrl: './prescreening-sigma-approva.component.scss'
})
export class PrescreeningSigmaApprovaComponent {
  @Input() data: any;
  modalRef?: BsModalRef;

  constructor(
    private readonly modalService: BsModalService
  ) {
    this.data = {
      sigmaApprova: {
        status: 'DONE',
        passed: false,
        reason: 'Ditemukan',
        appId: "1234567890",
        keterangan: "Kendaraan sedang dilakukan pengajuan di BCAF",
        cmoBranch: "Bekasi 1",
        statusApproval: "Data Entry"
      }
    }
  }

  openDetail(): void {
    const modalConfig: ModalOptions<SigmaApprovaModalComponent> = {
      initialState: { sigmaApprova: this.data?.sigmaApprova },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(SigmaApprovaModalComponent, modalConfig);
  }

}
