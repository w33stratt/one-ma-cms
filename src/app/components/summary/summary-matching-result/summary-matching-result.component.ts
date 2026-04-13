import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormMatchingKonsumenComponent } from "./form-matching-konsumen/form-matching-konsumen.component";

@Component({
  selector: 'app-summary-matching-result',
  standalone: true,
  imports: [CommonModule, FormMatchingKonsumenComponent],
  templateUrl: './summary-matching-result.component.html',
  styleUrl: './summary-matching-result.component.scss'
})
export class SummaryMatchingResultComponent {
  @Input() isLoading:boolean;
  @Input() data:any;

  constructor(){
    this.isLoading = false;
    this.data = {
      contactPerson: {
        memilikiPenjamin: true
      }
    };
  }

}
