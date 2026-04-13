import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IBottomButtonConfig } from './button-button-config.interface';

@Component({
  selector: 'app-button-action-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button-action-footer.component.html',
  styleUrl: './button-action-footer.component.scss'
})
export class ButtonActionFooterComponent {
  @Input() buttonConfigs: IBottomButtonConfig[] = [];
  @Output() buttonClick = new EventEmitter<any>();

  onButtonClick(action: string): void {
    this.buttonClick.emit(action);
  }

}
