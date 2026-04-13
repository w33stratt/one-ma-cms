import { Component, Input } from '@angular/core';
import { HistoryGroup } from '../../../store/summary-approval/summary-approval.models';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HistoryApprovalAwcComponent } from '../history-approval-awc/history-approval-awc.component';
import { HistoryApprovalEntryComponent } from '../history-approval-entry/history-approval-entry.component';

@Component({
  selector: 'app-history-approval',
  imports: [FontAwesomeModule, HistoryApprovalAwcComponent, HistoryApprovalEntryComponent],
  templateUrl: './history-approval.component.html',
  styleUrl: './history-approval.component.scss'
})
export class HistoryApprovalComponent {
  @Input() historyGroups: HistoryGroup[] | null = null;
  @Input() loading = false;

  openIndex: number | null = null;

  faChevronDown = faChevronDown;
  faChevronUp = faChevronUp;

  toggleAccordion(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
