import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

interface IStep {
  label: string;
  icon: string;
  active: boolean;
  loaded: boolean;
  icon_active: string;
}

@Component({
  selector: 'app-step',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step.component.html',
  styleUrl: './step.component.scss'
})
export class StepComponent implements OnChanges {
  @Input() activeStep: number = 0;
  @Output() activatedStep: EventEmitter<number> = new EventEmitter<number>();
  @Input() steps: IStep[] = []
  @Input() loading: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['activatedStep']) {
      this.steps[this.activeStep].loaded = true;
      this.setActiveStep(this.activeStep);
    }
  }

  setActiveStep(stepIndex: number | undefined) {
    if (stepIndex !== undefined) {
      this.steps[stepIndex].loaded = true;
      this.activatedStep.emit(stepIndex);
      this.steps.forEach((step, index) => {
        step.active = stepIndex >= index;
      });
    }
  }


}
