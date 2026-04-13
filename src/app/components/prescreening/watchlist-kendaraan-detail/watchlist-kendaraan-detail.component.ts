import { Component, Input } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-watchlist-kendaraan-detail',
  standalone: true,
  templateUrl: './watchlist-kendaraan-detail.component.html',
  styleUrl: './watchlist-kendaraan-detail.component.scss'
})
export class WatchlistKendaraanDetailComponent {
  @Input() kendaraan: any;

  constructor(public bsModalRef: BsModalRef) { }

  close(): void {
    this.bsModalRef.hide();
  }
}
