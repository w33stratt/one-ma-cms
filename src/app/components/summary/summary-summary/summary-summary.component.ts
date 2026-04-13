import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { SummaryAwalComponent } from "../../detail-approval-bm/summary-awal/summary-awal.component";
import { CustomTableComponent } from "../../custom-table/custom-table.component";
import { SummaryPrescreeningComponent } from '../../../components/detail-approval-bm/summary-prescreening/summary-prescreening.component';
import { ProfileKonsumenComponent } from "./profile-konsumen/profile-konsumen.component";
import { AnalisaLimaCComponent } from "./analisa-lima-c/analisa-lima-c.component";
import { PenyimpanganComponent } from "./penyimpangan/penyimpangan.component";
import { HasilAnalisaBmCmoComponent } from "./hasil-analisa-bm-cmo/hasil-analisa-bm-cmo.component";
import { ITableConfig, TdTypes } from '../../custom-table/custom-table.type';

@Component({
  selector: 'app-summary-summary',
  standalone: true,
  imports: [CommonModule, SummaryAwalComponent, CustomTableComponent, ProfileKonsumenComponent, AnalisaLimaCComponent, PenyimpanganComponent, HasilAnalisaBmCmoComponent, SummaryPrescreeningComponent],
  templateUrl: './summary-summary.component.html',
  styleUrl: './summary-summary.component.scss'
})
export class SummarySummaryComponent {
  @Input() isLoading: boolean;
  @Input() data: any;

  constructor() {
    this.isLoading = false;

    this.data = {
      summaryKontrak: [
        {
          perubahan: '% DP',
          before: '10',
          after: '30'
        },
        {
          perubahan: 'Admin Payment',
          before: 'On Loan',
          after: 'Prepaid'
        },
        {
          perubahan: '30',
          before: false,
          after: true
        },
      ]
    };
  }

  tableConfigs: ITableConfig[] = [
    {
      columnName: "Perubahan",
      fieldName: "perubahan",
      tdType: TdTypes.text,
    },
    {
      columnName: "Before",
      fieldName: "before",
      tdType: TdTypes.textOrIcon,
      renderAsIcon: (row) => typeof row.before === 'boolean'
    },
    {
      columnName: 'After',
      fieldName: 'after',
      tdType: TdTypes.textOrIcon,
      renderAsIcon: (row) => typeof row.after === 'boolean'
    },
  ]
}
