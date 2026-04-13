import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { CommonModule } from '@angular/common';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { WatchlistKendaraanDetailComponent } from '../watchlist-kendaraan-detail/watchlist-kendaraan-detail.component';

@Component({
  selector: 'app-prescreening-watchlist-kendaraan',
  standalone: true,
  imports: [PrescreeningStatusComponent, CommonModule],
  templateUrl: './prescreening-watchlist-kendaraan.component.html',
  styleUrl: './prescreening-watchlist-kendaraan.component.scss'
})
export class PrescreeningWatchlistKendaraanComponent {
  @Input() data: any;
  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    // default contoh data
    this.data = {
      watchlistKendaraan: {
        status: 'DONE',
        passed: false,
        reason: 'Terdapat di Watchlist',
        nama: 'Toyota Fortuner 2.8 GR Sport',
        kategori: 'Borrowed',
        noMesin: 'TR0865-AS658394-000003',
        noRangka: 'GD1RRVF858298352-7595'
      }
    };
  }

  openDetail(): void {
    const modalConfig: ModalOptions<WatchlistKendaraanDetailComponent> = {
      initialState: { kendaraan: this.data?.watchlistKendaraan },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(WatchlistKendaraanDetailComponent, modalConfig);
  }
}
