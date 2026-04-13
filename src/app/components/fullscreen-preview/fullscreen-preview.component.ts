import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { PdfViewerModule } from 'ng2-pdf-viewer';

type TFileSrc = 'image' | 'pdf' | 'other';

@Component({
  selector: 'app-fullscreen-preview',
  standalone: true,
  imports: [CommonModule, PdfViewerModule],
  templateUrl: './fullscreen-preview.component.html',
  styleUrl: './fullscreen-preview.component.scss'
})
export class FullscreenPreviewComponent implements OnInit {
  fileSrc: string | File | any;
  fileType: TFileSrc | any;
  potrait: boolean = false;
  @Input() rotateButton: boolean = false;
  @ViewChild('docImage', { static: false })
  docImage?: ElementRef<HTMLImageElement>;
  zoomMode: string = 'toggle';

  @Output() action: EventEmitter<string> = new EventEmitter<string>();

  constructor() {}

  ngOnInit() {
    if (window.innerWidth > 375) {
      this.zoomMode = 'hover';
    }
  }

  deg = 0;
  setOrientation() {
    this.deg = this.deg === 360 ? 90 : this.deg + 90;
    if (this.docImage?.nativeElement) {
      this.docImage.nativeElement.style.transform = `rotate(${this.deg}deg)`;

      if (this.deg === 90 || this.deg === 270) {
        this.docImage.nativeElement.classList.add('rotateImg');
      } else {
        this.docImage.nativeElement.classList.remove('rotateImg');
      }
    }
  }

  degPDF = 0;
  setOrientationPDF() {
    this.degPDF = this.degPDF === 360 ? 90 : this.degPDF + 90;
  }

  onClose() {
    this.action.emit('close');
  }
}
