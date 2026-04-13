import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-data-condition',
  imports: [CommonModule],
  templateUrl: './data-condition.component.html',
  styleUrl: './data-condition.component.scss'
})
export class DataConditionComponent {
  @Input() items: {
    boldPart?: string;
    text?: string;
    textBefore?: string;
    highlightPart?: string;
    textAfter?: string;
  }[] = [];
}
