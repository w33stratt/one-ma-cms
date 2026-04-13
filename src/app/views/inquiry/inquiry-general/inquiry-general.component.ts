import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";
import { DisplayDataComponent } from "../../../components/display-data/display-data.component";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import { ImgLoadingComponent } from "../../../components/img-loading/img-loading.component";
import { DocumentPreviewComponent } from "../../../components/document-preview/document-preview.component";
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";

@Component({
  selector: 'app-inquiry-general',
  standalone: true,
  imports: [CommonModule, KonsumenInfoComponent, DisplayDataComponent, ImgLoadingComponent, DocumentPreviewComponent, CardPlaceholderComponent],
  templateUrl: './inquiry-general.component.html',
  styleUrl: './inquiry-general.component.scss'
})
export class InquiryGeneralComponent {
  @Input() data: any;
  @Input() isLoading = false;

  faEdit = faEdit;
  loadingDoc: boolean;

  constructor() {
    this.loadingDoc = false;
    this.data = {
      segmentasi: 'HNWI',
      membership: 'Solitaire',
      lamaMembership: '10 Tahun',
      jenisDebitur: 'Korporasi',
      plafondBca: '2000000000',
      jenisCluster: 'A',
      salesOffice: '0008',
      salesOfficeName: 'Bandung - KCU',
      salesAgent: '056848',
      salesAgentName: 'Rosalyn Sihombing',
      namaPerekomendasi: 'Marlina Tan',
      jabatanPerekomendasi: 'Account Officer',
      cabangPerekomendasi: 'KCU Bandung'

    }
  }

  editForm() { }
}
