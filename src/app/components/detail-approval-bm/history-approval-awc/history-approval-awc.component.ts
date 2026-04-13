import { Component, Input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HistoryDetail } from '../../../store/summary-approval/summary-approval.models';

@Component({
  selector: 'app-history-approval-awc',
  imports: [DatePipe, CommonModule],
  templateUrl: './history-approval-awc.component.html',
  styleUrl: './history-approval-awc.component.scss'
})
export class HistoryApprovalAwcComponent {
  @Input({ required: true }) details: HistoryDetail[] = [];
}
