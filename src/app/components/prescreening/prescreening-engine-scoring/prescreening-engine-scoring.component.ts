import { Component, Input } from '@angular/core';
import { PrescreeningStatusComponent } from "../prescreening-status/prescreening-status.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prescreening-engine-scoring',
  standalone: true,
  imports: [PrescreeningStatusComponent, CommonModule],
  templateUrl: './prescreening-engine-scoring.component.html',
  styleUrl: './prescreening-engine-scoring.component.scss'
})
export class PrescreeningEngineScoringComponent {
  @Input() data: any;

  constructor() {
    this.data = {
      scoring: {
        statusBackgroundMatching: 'DONE',
        finalResult: 'Approve',
        passed: true,
      }
    }
  }

  openDetail() { }
}
