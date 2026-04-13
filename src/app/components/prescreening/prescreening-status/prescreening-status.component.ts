import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-prescreening-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prescreening-status.component.html',
  styleUrl: './prescreening-status.component.scss'
})
export class PrescreeningStatusComponent {
  @Input() status: any;
  @Input() passed: any;
  @Input() isApproval = false;
  @Input() isSigma = false;

}
