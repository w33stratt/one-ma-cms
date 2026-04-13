import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { DocumentPreviewComponent } from "../../document-preview/document-preview.component";
import { ImgLoadingComponent } from "../../img-loading/img-loading.component";

@Component({
  selector: 'app-data-dokumen-pending-ca',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, DocumentPreviewComponent, ImgLoadingComponent],
  templateUrl: './data-dokumen-pending-ca.component.html',
  styleUrl: './data-dokumen-pending-ca.component.scss'
})
export class DataDokumenPendingCaComponent {
  @Input() data:any;
  @Input() dataLoading:boolean;

  loadingDoc: boolean;

  constructor(){
    this.dataLoading = false;
    this.loadingDoc = false;
    this.data = {
      keteranganPendingCA: [
        {
          keterangan: "Tambahkan Mutasi Rekening Kons 3 Bulan Terakhir dari beberapa bank yang berbeda"
        }
      ],
      keteranganCMO: [
        {
          keterangan: "Terlampir mutasi rekening pasangan konsumen 3 bulan terakhir"
        }
      ]
    }
  }

}
