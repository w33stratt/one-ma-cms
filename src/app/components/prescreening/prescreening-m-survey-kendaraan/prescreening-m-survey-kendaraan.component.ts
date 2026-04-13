import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { CommonModule } from '@angular/common';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prescreening-m-survey-kendaraan',
  standalone: true,
  imports: [PrescreeningStatusComponent, CommonModule],
  templateUrl: './prescreening-m-survey-kendaraan.component.html',
  styleUrl: './prescreening-m-survey-kendaraan.component.scss'
})
export class PrescreeningMSurveyKendaraanComponent {
  @Input() data: any;
  @Input() appId: string = '';

  modalRef?: BsModalRef;

  constructor(
    private readonly router: Router
  ) {
    this.data = {
      surveyKendaraan: {
        status: 'DONE',
        passed: true
      }
    }
  }

  goToMSurveyDetail(): void {
    if (!this.appId) return;
    this.router.navigate(['/list-approval/detail-m-survey-kendaraan', this.appId]);
  }
}
