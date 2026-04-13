import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { DOC_ORIENTATION, NgxImageCompressService } from 'ngx-image-compress';
import { FullscreenPreviewComponent } from '../fullscreen-preview/fullscreen-preview.component';
import { NgxImageZoomModule } from 'ngx-image-zoom';
import { PdfViewerModule } from 'ng2-pdf-viewer';

type TFileSrc = 'image' | 'pdf' | 'other';
type TSize = 'half' | 'large' | 'square-small';

@Component({
  selector: 'app-document-preview',
  standalone: true,
  imports: [CommonModule, NgxImageZoomModule, PdfViewerModule],
  templateUrl: './document-preview.component.html',
  styleUrl: './document-preview.component.scss'
})
export class DocumentPreviewComponent implements OnChanges {
  @Input() imgSrc: any;
  @Input() sizeClass: TSize | any;
  @Input() rotateButton: boolean = false;
  @Input() previewOnly: boolean = false;
  @Input() loadingICR: boolean = false;
  @Input() uploading: boolean = false;
  @Input() fetching: boolean = false;
  @Input() deleted: boolean = false;
  @Input() loadingRemove: boolean = false;
  @Input() isInvalid: boolean = false;
  @Input() reUploadOnly: boolean = false;
  @Input() isModified: boolean = false;
  @Output() action: EventEmitter<string> = new EventEmitter();
  @Input() potrait: boolean = false;
  @ViewChild('docImage', { static: false })
  docImage?: ElementRef<HTMLDivElement>;

  unique = `doc-preview-${Math.random().toString(36).substr(2, 9)}`;

  fileType!: TFileSrc
  thumbImgSrc: any
  zoomScale = 1

  constructor(
    private readonly modalService: BsModalService,
    private readonly compressService: NgxImageCompressService
  ) { }

  imgEl?: HTMLDivElement;
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['imgSrc'] && typeof this.imgSrc === 'string') {
      const fileData = this.imgSrc.split(',')[0];
      this.thumbImgSrc = this.imgSrc;
      if (fileData.indexOf('application/pdf') >= 0) {
        this.fileType = 'pdf';
      } else if (
        fileData.indexOf('image/') >= 0 ||
        fileData.indexOf('.jpeg') >= 0 ||
        fileData.indexOf('.jpg') >= 0
      ) {
        this.fileType = 'image';
      } else {
        this.fileType = 'other';
      }
      // add compression to image for thumbnail Image
      if (this.fileType === 'image') {
        const [ratio, quality, smMaxWidth, lgMaxWidth] = [70, 70, 300, 600];

        this.compressService
          .compressFile(
            this.imgSrc,
            DOC_ORIENTATION.Default,
            ratio,
            quality,
            this.sizeClass === 'large' ? lgMaxWidth : smMaxWidth
          )
          .then((file) => {
            this.thumbImgSrc = file;
          })
      }
    }
  }

  deg = 0;
  setOrientation() {
    this.deg = this.deg === 360 ? 90 : this.deg + 90;
    if (this.docImage) {
      this.docImage.nativeElement.style.transform = `rotate(${this.deg}deg)`;
    }
  }

  degPDF = 0;
  setOrientationPDF() {
    this.degPDF = this.degPDF === 360 ? 90 : this.degPDF + 90;
  }

  modalRef: BsModalRef | any;

  onActionClick = () => {
    if (this.previewOnly) {
      this.showPreview();
    } else if (this.reUploadOnly) {
      this.action.emit('upload');
    } else {
      this.action.emit(this.previewOnly ? 'preview' : 'menu');
    }
  };
  openUploadModal = () => {
    if (!this.previewOnly) {
      this.action.emit('upload');
    }
  };

  showPreview() {
    const config: ModalOptions<FullscreenPreviewComponent> = {
      initialState: {
        fileSrc: this.imgSrc,
        fileType: this.fileType,
        potrait: this.potrait,
        rotateButton: this.rotateButton
      },
      class: 'modal-fs',
    };

    this.modalRef = this.modalService.show(FullscreenPreviewComponent, config);
    this.modalRef.content.action.subscribe((action: any) => {
      if (action === 'close') {
        this.modalRef.hide();
      }
    });
  }

  zoomInDoc() {
    this.zoomScale += 0.5;
  }
  zoomOutDoc() {
    if (this.zoomScale - 0.5 >= 1) {
      this.zoomScale -= 0.5;
    }
    else {
      this.zoomScale = 1
    }
  }
}
