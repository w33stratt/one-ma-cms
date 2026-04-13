import { Component, Input } from '@angular/core';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { CommonModule } from '@angular/common';
import { DetailHistoryRoComponent } from '../detail-history-ro/detail-history-ro.component';
import { PrescreeningStatusComponent } from '../../../../../components/prescreening/prescreening-status/prescreening-status.component';

@Component({
  selector: 'app-prescreening-history-ro-konsumen',
  standalone: true,
  imports: [CommonModule, PrescreeningStatusComponent],
  templateUrl: './prescreening-history-ro-konsumen.component.html',
  styleUrls: ['./prescreening-history-ro-konsumen.component.scss']
})
export class PrescreeningHistoryRoKonsumenComponent {
  @Input() data: any;
  @Input() appId: string = '';
  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    // Dummy data
    this.data = {
      historyRO: {
        status: 'DONE',
        passed: true,
        reason: 'RO Konsumen Lolos Validasi'
      }
    };
  }

  private subscribeToModalActions(): void {
    const content: any = this.modalRef?.content;
    if (!content?.action) return;

    content.action.subscribe((action: string) => {
      if (action === 'close') {
        this.modalRef?.hide();
      }
    });
  }

  openHistoryROModal(): void {
    const modalConfig: ModalOptions<DetailHistoryRoComponent> = {
      initialState: { appId: this.appId },
      class: 'modal-dialog-centered modal-lg'
    };

    this.modalRef = this.modalService.show(DetailHistoryRoComponent, modalConfig);
    this.subscribeToModalActions();
  }
}

