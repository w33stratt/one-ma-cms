import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryDetail } from '../../../store/summary-approval/summary-approval.models';

@Component({
  selector: 'app-history-approval-entry',
  imports: [CommonModule],
  templateUrl: './history-approval-entry.component.html',
  styleUrl: './history-approval-entry.component.scss'
})
export class HistoryApprovalEntryComponent {
  @Input({ required: true }) details: HistoryDetail[] = [];

}
