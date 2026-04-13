import { Component, Input } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-asset-registry-modal',
  imports: [],
  templateUrl: './asset-registry-modal.component.html',
  styleUrl: './asset-registry-modal.component.scss'
})
export class AssetRegistryModalComponent {
  @Input() assetRegistry: any;

  constructor(public bsModalRef: BsModalRef) { }

  close(): void {
    this.bsModalRef.hide();
  }
}
