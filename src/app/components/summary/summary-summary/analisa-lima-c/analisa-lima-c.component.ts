import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../card-placeholder/card-placeholder.component";
import { BcafAccordionComponent, AccordionGroupComponent } from "../../../bcaf-accordion/bcaf-accordion.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analisa-lima-c',
  standalone: true,
  imports: [CardPlaceholderComponent, BcafAccordionComponent, AccordionGroupComponent, CommonModule],
  templateUrl: './analisa-lima-c.component.html',
  styleUrl: './analisa-lima-c.component.scss'
})
export class AnalisaLimaCComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  tabLoaded : any = {
    character: false,
    capacity: false,
    capital: false,
    collateral: false,
    condition: false,
    kesimpulanAnalisa5c: false
  }

  loadTab(tab: any) {
    this.tabLoaded[tab] = true;
  }

  constructor(){
    this.isLoading = false;
  }
}
