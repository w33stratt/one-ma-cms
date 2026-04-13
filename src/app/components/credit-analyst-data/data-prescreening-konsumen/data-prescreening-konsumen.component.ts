import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { PrescreeningDukcapilComponent } from "../../prescreening/prescreening-dukcapil/prescreening-dukcapil.component";
import { PrescreeningWatchlistKonsumenComponent } from "../../prescreening/prescreening-watchlist-konsumen/prescreening-watchlist-konsumen.component";
import { PrescreeningMatchingExternalComponent } from "../../prescreening/prescreening-matching-external/prescreening-matching-external.component";
import { PrescreeningEngineScoringComponent } from "../../prescreening/prescreening-engine-scoring/prescreening-engine-scoring.component";
import { PrescreeningSlikComponent } from "../../prescreening/prescreening-slik/prescreening-slik.component";
import { PrescreeningMSurveyKonsumenComponent } from "../../prescreening/prescreening-m-survey-konsumen/prescreening-m-survey-konsumen.component";
import { PrescreeningZonaKodeposComponent } from "../../prescreening/prescreening-zona-kodepos/prescreening-zona-kodepos.component";

@Component({
  selector: 'app-data-prescreening-konsumen',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, PrescreeningDukcapilComponent, PrescreeningWatchlistKonsumenComponent, PrescreeningMatchingExternalComponent, PrescreeningEngineScoringComponent, PrescreeningSlikComponent, PrescreeningMSurveyKonsumenComponent, PrescreeningZonaKodeposComponent],
  templateUrl: './data-prescreening-konsumen.component.html',
  styleUrl: './data-prescreening-konsumen.component.scss'
})
export class DataPrescreeningKonsumenComponent {
  @Input() dataLoading: any;

  constructor(){
    this.dataLoading = false;
  }
}
