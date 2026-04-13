import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-detail-cluster-modal',
  imports: [CommonModule],
  templateUrl: './detail-cluster-modal.component.html',
  styleUrl: './detail-cluster-modal.component.scss'
})
export class DetailClusterModalComponent {
  @Input() appId?: string;
  @Output() action = new EventEmitter<string>();

  items = [
    { label: 'Segmentasi', value: 'HNWI' },
    { label: 'Membership', value: 'Solitaire' },
    { label: 'Lama Membership', value: '10 Tahun' },
    { label: 'Jenis Debitur', value: 'Korporasi' },
    { label: 'Plafond di BCA', value: '20 Milyar' }
  ];

  clusterLabel = 'Jenis Cluster';
  clusterValue = 'A';

  close(): void {
    this.action.emit('close');
  }
}
