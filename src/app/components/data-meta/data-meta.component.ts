import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-data-meta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-meta.component.html',
  styleUrl: './data-meta.component.scss'
})
export class DataMetaComponent {
  @Input() data: any;
  
  constructor(){
    this.data = {
      konsumen : "Achmad Fandhy Akhbar",
      cmo : "Rana Haviz",
      bm : "Tiara Tamara",
      cabang : "KKB Pondok Indah",
      dealer : "Pondok Indah"
    }
  }
}
