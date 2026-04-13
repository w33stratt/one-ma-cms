import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { DocumentPreviewComponent } from "../document-preview/document-preview.component";
import { CommonModule } from '@angular/common';
import { ActionType } from './checker-field.type';
import { NgModel } from '@angular/forms';
import { CheckerFieldOutput, TooltipPlacement, ValueType } from './checker-field.type';

@Component({
  selector: 'app-checker-field',
  standalone: true,
  imports: [CommonModule, DocumentPreviewComponent],
  templateUrl: './checker-field.component.html',
  styleUrl: './checker-field.component.scss'
})
export class CheckerFieldComponent implements OnChanges {
  @ViewChild('editBtnRef') editBtnRef!: ElementRef<HTMLButtonElement>;
  @ViewChild('note') noteRef!: NgModel;
  @Input() placement: TooltipPlacement = 'bottom';
  @Input() field!: string;
  @Input() label: string | any;
  @Input() value: string | number | any;
  @Input() valueType: ValueType | any;
  @Input() checked: boolean = true;
  @Input() note: string | any;
  @Input() readonly: boolean | any;
  @Input() isModified: boolean | any;
  @Input() potrait: boolean | any;
  @Input() rowStyle: boolean | any;
  @Input() inputNote: string | any;
  @Output() changes: EventEmitter<CheckerFieldOutput> = new EventEmitter();

  /**
   * used to store initial input
   * when user cancel the value of the model replaced with this variable
   */
  private initialInput: string | any;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inputNote']) {
      this.initialInput = this.inputNote;
      this.checked = !this.inputNote;
    }
  }

  handleChange(e: any) {
    this.checked = e.target.checked;
  }

  removeNote() {
    this.checked = true;
    this.note = '';
    this.inputNote = '';
    this.changes.emit(this.setOutput('remove'));
  }

  cancelNote() {
    this.checked = !this.inputNote;
    this.inputNote = this.initialInput;
    this.editBtnRef.nativeElement.click();
    this.changes.emit(this.setOutput('cancel'));
  }

  saveNote() {
    if (this.inputNote) {
      this.note = this.inputNote;
      this.editBtnRef.nativeElement.click();
      this.changes.emit(this.setOutput('save'));
    } else {
      this.noteRef.control.markAsTouched();
    }
  }

  setOutput(action: ActionType): CheckerFieldOutput {
    return {
      field: this.field,
      reason: this.note,
      checked: this.checked,
      action,
    };
  }
}
