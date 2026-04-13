import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { CommonModule } from '@angular/common';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { DetailWatchlistKonsumenComponent } from '../../detail-watchlist-konsumen/detail-watchlist-konsumen.component';

@Component({
  selector: 'app-prescreening-watchlist-konsumen',
  standalone: true,
  imports: [PrescreeningStatusComponent, CommonModule],
  templateUrl: './prescreening-watchlist-konsumen.component.html',
  styleUrl: './prescreening-watchlist-konsumen.component.scss'
})
export class PrescreeningWatchlistKonsumenComponent {
  @Input() data: any;
  @Input() appId: string = '';
  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    // default contoh data
    this.data = {
      watchlistKendaraan: {
        status: 'DONE',
        passed: true,
        reason: 'Clean',
        nama: 'Toyota Fortuner 2.8 GR Sport',
        kategori: 'Borrowed',
        noMesin: 'TR0865-AS658394-000003',
        noRangka: 'GD1RRVF858298352-7595'
      }
    };
  }

  openDetail(): void {
    const modalConfig: ModalOptions<DetailWatchlistKonsumenComponent> = {
      initialState: { appId: this.appId },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(DetailWatchlistKonsumenComponent, modalConfig);
  }
}
