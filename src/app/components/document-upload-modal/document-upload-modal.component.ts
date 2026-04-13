import {
  Component,
  EventEmitter,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { NgxImageCompressService } from 'ngx-image-compress';
import { CommonModule } from '@angular/common';

// services & utilities kamu
import { ImageService } from '../../services/image/image-service';
import { DocumentHelper } from '../../utilities/document-helper';

@Component({
  selector: 'app-document-upload-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './document-upload-modal.component.html',
  styleUrls: ['./document-upload-modal.component.scss'],
  encapsulation: ViewEncapsulation.None,
  providers: [NgxImageCompressService],
})
export class DocumentUploadModalComponent {
  title: string = 'Upload Foto/Dokumen Hasil Analisa Kredit'
  action: EventEmitter<string> = new EventEmitter();
  multiple: boolean = false;

  @Output() uploadedFile: EventEmitter<string> = new EventEmitter();
  @Output() uploadedFiles: EventEmitter<File[]> = new EventEmitter();

  MAX_NON_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
  MAX_IMAGE_SIZE_MB = 1;
  MAX_IMAGE_SIZE_BYTES = 1 * 1024 * 1024;
  MIN_IMAGE_SIZE_BYTES = 200 * 1024;

  constructor(
    public modalRef: BsModalRef,
    private readonly toast: ToastrService,
    private readonly imageService: ImageService
  ) { }

  handleFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    if (!this.multiple) {
      const file = input.files[0];
      DocumentHelper.fileToBase64(file).then((base64: string) => {
        DocumentHelper.getFileType(file).then((type: string) => {
          const fileSize = file.size;
          if (type === 'image') {
            this.compressFile(base64);
          } else if (type === 'pdf') {
            if (fileSize > this.MAX_NON_IMAGE_SIZE) {
              this.toast.error('Ukuran file melebihi batas maksimum 5MB');
            } else {
              this.uploadedFile.emit(base64);
            }
          } else {
            this.toast.error('Extensi file tidak didukung');
          }
        });
      });
    } else {
      this.handleMultipleFileUpload(input.files);
    }
  }

  handleMultipleFileUpload(files: FileList) {
    this.uploadedFiles.emit(Array.from(files));
  }

  compressFile(file: string) {
    this.imageService.compress(file).then((result) => {
      this.uploadedFile.emit(result);
    });
  }

  setAction = (action: string) => {
    this.action.emit(action);
  };

  hideModal() {
    this.modalRef.hide();
    this.action.emit('cancel');
  }
}
