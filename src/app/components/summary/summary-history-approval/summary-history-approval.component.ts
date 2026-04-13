import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { BcafAccordionComponent, AccordionGroupComponent } from "../../bcaf-accordion/bcaf-accordion.component";

@Component({
  selector: 'app-summary-history-approval',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, BcafAccordionComponent, AccordionGroupComponent],
  templateUrl: './summary-history-approval.component.html',
  styleUrl: './summary-history-approval.component.scss'
})
export class SummaryHistoryApprovalComponent {
  @Input() data:any;
  @Input() isLoading: boolean;

  tabLoaded : any = {
    historyApprovalEntry: false,
    historyApprovalAWC: false,
  }

  loadTab(tab: any) {
    this.tabLoaded[tab] = true;
  }

  constructor(){
    this.isLoading = false;
  }
}
