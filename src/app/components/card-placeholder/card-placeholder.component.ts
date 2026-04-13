import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-placeholder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-placeholder.component.html',
  styleUrl: './card-placeholder.component.scss'
})
export class CardPlaceholderComponent {
  @Input() isTransparent: boolean = false;
}
