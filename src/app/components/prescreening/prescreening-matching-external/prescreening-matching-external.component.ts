import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { DetailMatchingExternalComponent } from '../detail-matching-external/detail-matching-external.component';

@Component({
  selector: 'app-prescreening-matching-external',
  standalone: true,
  imports: [CommonModule, PrescreeningStatusComponent],
  templateUrl: './prescreening-matching-external.component.html',
  styleUrl: './prescreening-matching-external.component.scss'
})
export class PrescreeningMatchingExternalComponent {
  @Input() data: any;
  @Input() isRecomendationBM: boolean;
  @Input() appId: string = '';

  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    this.isRecomendationBM = true;
    this.data = {
      matching: {
        status: 'DONE',
        passed: true
      }

    }
  }

  openMatchingExternalModal(): void {
    const modalConfig: ModalOptions<DetailMatchingExternalComponent> = {
      initialState: { appId: this.appId },
      class: 'modal-dialog-centered modal-lg'
    };

    this.modalRef = this.modalService.show(DetailMatchingExternalComponent, modalConfig);
    this.subscribeToModalActions();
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

}
