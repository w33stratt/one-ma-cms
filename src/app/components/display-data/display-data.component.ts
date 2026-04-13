import { Component, ContentChild, HostBinding, Input, TemplateRef } from '@angular/core';
import { DefaultDisplayPipe } from "../../pipes/default-display.pipe";
import { CommonModule } from '@angular/common';

type Display = 'column' | 'inline' | 'cluster';

@Component({
  selector: 'app-display-data',
  imports: [DefaultDisplayPipe, CommonModule],
  templateUrl: './display-data.component.html',
  styleUrl: './display-data.component.scss'
})
export class DisplayDataComponent {
  @Input() prefix?: string;
  @Input() suffix?: string;
  @Input() label?: string;
  @Input() sublabel?: string;
  @Input() value: any;
  @Input() className: string = 'col-6 col-md-4';
  @Input() isModified: boolean = false;
  @Input() valueClass?: string;
  @Input() labelClass?: string;
  @Input() display: Display = 'column';
  @ContentChild('prefixTpl') prefixTpl?: TemplateRef<any>;
  @ContentChild('suffixTpl') suffixTpl?: TemplateRef<any>;
  @HostBinding('class')
  get hostClasses() {
    return this.className;
  }
}
