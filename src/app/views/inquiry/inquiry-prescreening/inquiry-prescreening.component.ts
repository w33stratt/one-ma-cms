import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../../components/card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { PrescreeningDukcapilComponent } from "../../../components/prescreening/prescreening-dukcapil/prescreening-dukcapil.component";
import { PrescreeningWatchlistKonsumenComponent } from "../../../components/prescreening/prescreening-watchlist-konsumen/prescreening-watchlist-konsumen.component";
import { PrescreeningEngineScoringComponent } from "../../../components/prescreening/prescreening-engine-scoring/prescreening-engine-scoring.component";
import { PrescreeningSlikComponent } from "../../../components/prescreening/prescreening-slik/prescreening-slik.component";
import { PrescreeningMSurveyKonsumenComponent } from "../../../components/prescreening/prescreening-m-survey-konsumen/prescreening-m-survey-konsumen.component";
import { PrescreeningZonaKodeposComponent } from "../../../components/prescreening/prescreening-zona-kodepos/prescreening-zona-kodepos.component";
import { PrescreeningPlafondKkbComponent } from "../../../components/prescreening/prescreening-plafond-kkb/prescreening-plafond-kkb.component";
import { PrescreeningAnalisaLimaCComponent } from "../../../components/prescreening/prescreening-analisa-lima-c/prescreening-analisa-lima-c.component";
import { PrescreeningMatchingExternalComponent } from "../../../components/prescreening/prescreening-matching-external/prescreening-matching-external.component";
import { PrescreeningWatchlistKendaraanComponent } from "../../../components/prescreening/prescreening-watchlist-kendaraan/prescreening-watchlist-kendaraan.component";
import { PrescreeningAssetRegistryComponent } from "../../../components/prescreening/prescreening-asset-registry/prescreening-asset-registry.component";
import { PrescreeningMSurveyKendaraanComponent } from "../../../components/prescreening/prescreening-m-survey-kendaraan/prescreening-m-survey-kendaraan.component";
import { PrescreeningSigmaApprovaComponent } from "../../../components/prescreening/prescreening-sigma-approva/prescreening-sigma-approva.component";
import { PrescreeningSigmaFinancoreComponent } from "../../../components/prescreening/prescreening-sigma-financore/prescreening-sigma-financore.component";
import { KonsumenInfoComponent } from "../../../components/detail-approval-bm/konsumen-info/konsumen-info.component";

@Component({
  selector: 'app-inquiry-prescreening',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, PrescreeningDukcapilComponent, PrescreeningWatchlistKonsumenComponent, PrescreeningEngineScoringComponent, PrescreeningSlikComponent, PrescreeningMSurveyKonsumenComponent, PrescreeningZonaKodeposComponent, PrescreeningPlafondKkbComponent, PrescreeningAnalisaLimaCComponent, PrescreeningMatchingExternalComponent, PrescreeningWatchlistKendaraanComponent, PrescreeningAssetRegistryComponent, PrescreeningMSurveyKendaraanComponent, PrescreeningSigmaApprovaComponent, PrescreeningSigmaFinancoreComponent, KonsumenInfoComponent],
  templateUrl: './inquiry-prescreening.component.html',
  styleUrl: './inquiry-prescreening.component.scss'
})
export class InquiryPrescreeningComponent {
  @Input() isLoading = false;

}
