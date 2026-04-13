import { Component, Input, OnInit } from '@angular/core';
import { DisplayDataComponent } from '../../display-data/display-data.component';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { DetailClusterModalComponent } from '../../detail-cluster-modal/detail-cluster-modal.component';
import { Router } from '@angular/router';
import { DetailWatchlistKonsumenComponent } from '../../detail-watchlist-konsumen/detail-watchlist-konsumen.component';

@Component({
  selector: 'app-summary-prescreening',
  standalone: true,
  imports: [DisplayDataComponent],
  templateUrl: './summary-prescreening.component.html',
  styleUrl: './summary-prescreening.component.scss'
})
export class SummaryPrescreeningComponent implements OnInit {
  @Input() summaryPrscreening: any[] | null = null;
  @Input() loading = false;
  @Input() appId: string = '';

  modalRef?: BsModalRef;

  constructor(
    private readonly modalService: BsModalService,
    private readonly router: Router
  ) { }

  ngOnInit(): void { }

  openClusterDetailModal(): void {
    const modalConfig: ModalOptions<DetailClusterModalComponent> = {
      initialState: { appId: this.appId },
      class: 'modal-dialog-centered modal-lg'
    };

    this.modalRef = this.modalService.show(DetailClusterModalComponent, modalConfig);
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

  openWatchlistKonsumenModal(): void {
    const modalConfig: ModalOptions<DetailWatchlistKonsumenComponent> = {
      initialState: { appId: this.appId },
      class: 'modal-dialog-centered modal-lg'
    };

    this.modalRef = this.modalService.show(DetailWatchlistKonsumenComponent, modalConfig);
    this.subscribeToModalActions();
  }

  goToMSurveyDetail(): void {
    if (!this.appId) return;
    this.router.navigate(['/list-approval/detail-m-survey-konsumen', this.appId]);
  }
}
