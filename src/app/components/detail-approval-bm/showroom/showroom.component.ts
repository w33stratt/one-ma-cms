import { Component } from '@angular/core';
import { DisplayDataComponent } from '../../display-data/display-data.component';
import { DocumentPreviewComponent } from '../../document-preview/document-preview.component';

@Component({
  selector: 'app-showroom',
  standalone: true,
  imports: [DisplayDataComponent, DocumentPreviewComponent],
  templateUrl: './showroom.component.html',
  styleUrl: './showroom.component.scss'
})
export class ShowroomComponent {

}
