import { AfterViewInit, Component, EventEmitter, Input } from '@angular/core';

type ModalType = 'confirmation' | 'info' | 'notification';

export interface IShowModalParam {
  title: string;
  description?: string;
  iconName: string;
}

export interface BcafModalConfig {
  title: string;
  type?: ModalType;
  icon?: string;
  description?: string;
  infoDescription?: string;
  buttonStyle?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  classInfo?: string;
}

@Component({
  selector: 'app-bcaf-modal',
  standalone: true,
  imports: [],
  templateUrl: './bcaf-modal.component.html',
  styleUrl: './bcaf-modal.component.scss'
})
export class BcafModalComponent implements AfterViewInit {
  @Input() config!: BcafModalConfig;

  private readonly defaultConfig: BcafModalConfig = {
    title: 'title',
    type: 'confirmation',
    icon: '',
    description: '',
    infoDescription: '',
    buttonStyle: 'horizontal',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    classInfo: ''
  };

  public action: EventEmitter<string> = new EventEmitter();

  ngAfterViewInit() {
    this.config = {
      ...this.defaultConfig,
      ...this.config
    };
  }

  onCancel = () => {
    this.action.emit('cancel');
  };

  onConfirm = () => {
    this.action.emit('confirm');
  };
}
