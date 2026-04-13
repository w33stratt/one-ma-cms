import { Component, Input } from '@angular/core';
import { DefaultDisplayPipe } from '../../pipes/default-display.pipe';

type Display = 'column' | 'inline';

@Component({
  selector: 'app-display-data-small',
  imports: [DefaultDisplayPipe],
  templateUrl: './display-data-small.component.html',
  styleUrl: './display-data-small.component.scss'
})
export class DisplayDataSmallComponent {
  @Input()
  prefix!: string;
  @Input()
  suffix!: string;
  @Input()
  label!: string;
  @Input()
  sublabel!: string;
  @Input()
  value!: string;
  @Input() className: string = 'col-6 col-md-4';
  @Input() isModified: boolean = false;
  @Input() valueClass: string = '';
  @Input() labelClass: string = '';
  @Input() display: Display = 'column';
}
