import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-plafond-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plafond-modal.component.html',
  styleUrl: './plafond-modal.component.scss',
})
export class PlafondModalComponent {
  sisaPlafond = 20000000000;
  proyeksiSisaPlafond = 18500000000;

  constructor(public bsModalRef: BsModalRef) { }

  close(): void {
    this.bsModalRef.hide();
  }
}
