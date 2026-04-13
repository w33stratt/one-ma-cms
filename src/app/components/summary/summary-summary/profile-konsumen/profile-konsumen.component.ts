import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../card-placeholder/card-placeholder.component";
import { BcafAccordionComponent, AccordionGroupComponent } from "../../../bcaf-accordion/bcaf-accordion.component";

@Component({
  selector: 'app-profile-konsumen',
  standalone: true,
  imports: [CommonModule, CardPlaceholderComponent, BcafAccordionComponent, AccordionGroupComponent],
  templateUrl: './profile-konsumen.component.html',
  styleUrl: './profile-konsumen.component.scss'
})
export class ProfileKonsumenComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  tabLoaded : any = {
    dataKonsumen: false,
    dataPekerjaan: false,
    summaryPefindo: false,
    historyRO: false,
    dataPengajuanKredit: false,
    dataPenghasilanPengeluaran: false
  }

  loadTab(tab: any) {
    this.tabLoaded[tab] = true;
  }

  constructor(){
    this.isLoading = false;
  }

}
