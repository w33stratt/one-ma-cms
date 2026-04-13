import { Component, Input } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-sigma-approva-modal',
  imports: [],
  templateUrl: './sigma-approva-modal.component.html',
  styleUrl: './sigma-approva-modal.component.scss'
})
export class SigmaApprovaModalComponent {
  @Input() sigmaApprova: any;

  constructor(public bsModalRef: BsModalRef) { }

  close(): void {
    this.bsModalRef.hide();
  }
}
