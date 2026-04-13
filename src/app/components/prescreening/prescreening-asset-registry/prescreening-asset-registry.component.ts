import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { AssetRegistryModalComponent } from '../asset-registry-modal/asset-registry-modal.component';

@Component({
  selector: 'app-prescreening-asset-registry',
  standalone: true,
  imports: [CommonModule, PrescreeningStatusComponent],
  templateUrl: './prescreening-asset-registry.component.html',
  styleUrl: './prescreening-asset-registry.component.scss'
})
export class PrescreeningAssetRegistryComponent {
  @Input() data: any;
  modalRef?: BsModalRef;

  constructor(private readonly modalService: BsModalService) {
    // default contoh data
    this.data = {
      assetRegistry: {
        status: 'DONE',
        passed: false,
        reason: 'Dijaminkan di Astra FIF',
        lembaga: 'Astra FIF',
        nama: 'Toyota Fortuner 2.8 GR Sport',
      }
    }
  }

  openDetail(): void {
    const modalConfig: ModalOptions<AssetRegistryModalComponent> = {
      initialState: { assetRegistry: this.data?.assetRegistry },
      class: 'modal-dialog-centered modal-lg'
    };
    this.modalRef = this.modalService.show(AssetRegistryModalComponent, modalConfig);
  }

}
