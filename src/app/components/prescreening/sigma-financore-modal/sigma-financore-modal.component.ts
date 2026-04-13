import { Component, Input } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-sigma-financore-modal',
  imports: [],
  templateUrl: './sigma-financore-modal.component.html',
  styleUrl: './sigma-financore-modal.component.scss'
})
export class SigmaFinancoreModalComponent {
  @Input() sigmaFinancore: any;

  constructor(public bsModalRef: BsModalRef) { }

  close(): void {
    this.bsModalRef.hide();
  }
}
