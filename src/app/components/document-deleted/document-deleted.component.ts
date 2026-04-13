import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

type SizeClass = 'half' | 'full';

@Component({
  selector: 'app-document-deleted',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './document-deleted.component.html',
  styleUrls: ['./document-deleted.component.scss']
})
export class DocumentDeletedComponent {
  @Input() id: string = '';
  @Input() docName: string = '';
  @Input() desc: string = '';
  @Input() sizeClass: SizeClass = 'full'; // default full
}
