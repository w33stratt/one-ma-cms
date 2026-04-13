import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { CommonModule } from '@angular/common';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prescreening-m-survey-konsumen',
  standalone: true,
  imports: [PrescreeningStatusComponent, CommonModule],
  templateUrl: './prescreening-m-survey-konsumen.component.html',
  styleUrl: './prescreening-m-survey-konsumen.component.scss'
})
export class PrescreeningMSurveyKonsumenComponent {
  @Input() data: any;
  @Input() appId: string = '';

  modalRef?: BsModalRef;

  constructor(
    private readonly modalService: BsModalService,
    private readonly router: Router
  ) {
    this.data = {
      surveyKonsumen: {
        status: 'DONE',
        passed: true
      }
    };
  }

  goToMSurveyDetail(): void {
    if (!this.appId) return;
    this.router.navigate(['/list-approval/detail-m-survey-konsumen', this.appId]);
  }
}
