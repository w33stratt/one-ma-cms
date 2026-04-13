import { Routes } from '@angular/router';
import { ApprovalBmComponent } from './approval-bm.component';
import { DetailApprovalBmComponent } from './detail-approval-bm/detail-approval-bm.component';
import { DetailMSurveyKonsumenComponent } from './detail-m-survey-konsumen/detail-m-survey-konsumen.component';
import { DetailMSurveyKendaraanComponent } from './detail-m-survey-kendaraan/detail-m-survey-kendaraan.component';
import { DetailSlikComponent } from './prescreening/detail-slik/detail-slik.component';

export const routes: Routes = [
    { path: '', component: ApprovalBmComponent },
    { path: 'detail-approval-bm/:appid', component: DetailApprovalBmComponent },
    { path: 'detail-m-survey-konsumen/:appid', component: DetailMSurveyKonsumenComponent },
    { path: 'detail-m-survey-kendaraan/:appid', component: DetailMSurveyKendaraanComponent },
    { path: 'detail-slik/:appid', component: DetailSlikComponent },
];
