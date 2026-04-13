import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-data-collateral',
  imports: [CommonModule],
  templateUrl: './data-collateral.component.html',
  styleUrl: './data-collateral.component.scss'
})
export class DataCollateralComponent {
  @Input() items: {
    boldPart?: string;
    text?: string;
    textBefore?: string;
    highlightPart?: string;
    textAfter?: string;
  }[] = [];
}
