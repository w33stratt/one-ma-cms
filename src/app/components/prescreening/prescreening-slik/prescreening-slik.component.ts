import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prescreening-slik',
  standalone: true,
  imports: [PrescreeningStatusComponent, CommonModule],
  templateUrl: './prescreening-slik.component.html',
  styleUrl: './prescreening-slik.component.scss'
})
export class PrescreeningSlikComponent {
  @Input() data: any;
  @Input() appId: string = '';

  constructor(private readonly router: Router) {
    this.data = {
      slik: {
        statusBackgroundMatching: 'DONE',
        passed: true,
      }
    }
  }

  goToMSlikDetail(): void {
    if (!this.appId) return;
    this.router.navigate(['/list-approval/detail-slik', this.appId]);
  }
}
