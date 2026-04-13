import { AfterViewInit, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { AlertModule } from 'ngx-bootstrap/alert';

interface IDocTypeForm {
  docType: FormControl<string>;
  otherName: FormControl<string>;
}

type TFileSrc = 'image' | 'pdf' | 'other';

@Component({
  selector: 'app-document-type-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PdfViewerModule, AlertModule],
  templateUrl: './document-type-form.component.html',
  styleUrls: ['./document-type-form.component.scss']
})
export class DocumentTypeFormComponent implements OnInit, AfterViewInit {
  @Output() action = new EventEmitter<any>();

  fileSrc!: string;
  docTypes: { label: string; value: string }[] = [];
  fileType!: TFileSrc;
  forceOther = false;

  docTypeForm: FormGroup<IDocTypeForm> = new FormGroup<IDocTypeForm>({
    docType: new FormControl<string>('', { validators: [Validators.required], nonNullable: true }),
    otherName: new FormControl<string>('', { nonNullable: true })
  });

  get formValue() {
    return this.docTypeForm.getRawValue();
  }

  ngOnInit() {
    if (this.docTypes?.length !== 0 || this.forceOther) {
      this.docTypes.push({
        label: 'Lainnya',
        value: 'other'
      });
    }

    if (this.forceOther) {
      this.docTypeForm.controls.docType.setValue('other');
      this.docTypeForm.controls.docType.disable();
    }

    if (typeof this.fileSrc === 'string') {
      const fileData = this.fileSrc.split(',')[0];
      if (fileData.includes('application/pdf')) {
        this.fileType = 'pdf';
        this.docTypeForm.controls.docType.enable();
      } else if (
        fileData.includes('image/') ||
        fileData.includes('.jpeg') ||
        fileData.includes('.jpg')
      ) {
        this.fileType = 'image';
        this.docTypeForm.controls.docType.enable();
      } else {
        this.fileType = 'other';
        this.docTypeForm.controls.docType.disable();
      }
      this.docTypeForm.controls.docType.updateValueAndValidity();
    }
  }

  ngAfterViewInit(): void {
    // fallback kalau disable lewat Angular ngControl tidak berhasil
    if (this.forceOther) {
      document.getElementById('doctype_select')?.setAttribute('disabled', 'true');
    }
  }

  get disable() {
    return this.fileType === 'other';
  }

  saving = false;

  setAction(type: 'cancel' | 'save') {
    if (type === 'cancel') {
      this.action.emit({ type });
    } else if (type === 'save') {
      this.saving = true;
      if (this.docTypes?.length !== 0 && this.docTypeForm.valid) {
        this.action.emit({
          type,
          data: {
            ...this.docTypeForm.value
          }
        });
        setTimeout(() => {
          this.saving = false;
        }, 1000);
      } else if (this.docTypes?.length === 0) {
        this.action.emit({
          type,
          data: {
            ...this.docTypeForm.value
          }
        });
      } else {
        this.docTypeForm.markAllAsTouched();
      }
    }
  }
}
