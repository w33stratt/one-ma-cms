import { Component, Input, OnInit } from '@angular/core';
import { DisplayDataComponent } from '../../display-data/display-data.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-summary-prescreening-kendaraan',
  imports: [DisplayDataComponent],
  templateUrl: './summary-prescreening-kendaraan.component.html',
  styleUrl: './summary-prescreening-kendaraan.component.scss'
})
export class SummaryPrescreeningKendaraanComponent implements OnInit {
  @Input() summaryPrscreeningKendaraan: any[] | null = null;
  @Input() loading = false;
  @Input() appId: string = '';

  modalRef?: BsModalRef;

  constructor(
    private readonly modalService: BsModalService,
    private readonly router: Router
  ) { }

  ngOnInit(): void { }

  goToMSurveyKendaraanDetail(): void {
    if (!this.appId) return;
    this.router.navigate(['/list-approval/detail-m-survey-kendaraan', this.appId]);
  }
}
