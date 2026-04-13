import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-data-character',
  imports: [CommonModule],
  templateUrl: './data-character.component.html',
  styleUrl: './data-character.component.scss'
})
export class DataCharacterComponent {
  @Input() title!: string;
  @Input() items: {
    boldPart?: string;
    text?: string;
    textBefore?: string;
    highlightPart?: string;
    textAfter?: string;
  }[] = [];
}
