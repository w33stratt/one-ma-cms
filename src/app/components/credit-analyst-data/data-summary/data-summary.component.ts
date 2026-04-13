import { Component, Input } from '@angular/core';
import { CardPlaceholderComponent } from "../../card-placeholder/card-placeholder.component";
import { CommonModule } from '@angular/common';
import { CheckerFieldComponent } from "../../checker-field/checker-field.component";
import { CustomTableComponent } from "../../custom-table/custom-table.component";
import { ITableConfig, TdTypes } from '../../custom-table/custom-table.type';

@Component({
  selector: 'app-data-summary',
  standalone: true,
  imports: [CardPlaceholderComponent, CommonModule, CheckerFieldComponent, CustomTableComponent],
  templateUrl: './data-summary.component.html',
  styleUrl: './data-summary.component.scss'
})
export class DataSummaryComponent {
  @Input() dataLoading: boolean;
  @Input() data: any;

  tableConfigsRiwayatAktif: ITableConfig[] = [
    {
      columnName: "Lembaga",
      fieldName: "lembaga",
      tdType: TdTypes.text,
    },
    {
      columnName: "Jenis Fasilitas",
      fieldName: "jenisFasilitas",
      tdType: TdTypes.text,
    },
    {
      columnName: 'Tanggal Buka',
      fieldName: 'tanggalBuka',
      tdType: TdTypes.dateTime,
    },
    {
      columnName: 'Status',
      fieldName: 'status',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Plafond (Rp)',
      fieldName: 'plafond',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Baki Debet',
      fieldName: 'bakiDebet',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Jatuh Tempo (Rp)',
      fieldName: 'jatuhTempo',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Tunggakan (Hari)',
      fieldName: 'tunggakan',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Kol Saat Ini',
      fieldName: 'kolSaatIni',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Kol Max',
      fieldName: 'kolMax',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Tgl Kol Max',
      fieldName: 'tglKolMax',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Freq. Restruktur',
      fieldName: 'restruktur',
      tdType: TdTypes.text,
    }
  ]

  tableConfigsRiwayatNonAktif: ITableConfig[] = [
    {
      columnName: "Lembaga",
      fieldName: "lembaga",
      tdType: TdTypes.text
    },
    {
      columnName: "Jenis Fasilitas",
      fieldName: "jenisFasilitas",
      tdType: TdTypes.text
    },
    {
      columnName: 'Tanggal Buka',
      fieldName: 'tanggalBuka',
      tdType: TdTypes.dateTime
    },
    {
      columnName: 'Status',
      fieldName: 'status',
      tdType: TdTypes.text
    },
    {
      columnName: 'Plafond (Rp)',
      fieldName: 'plafond',
      tdType: TdTypes.text
    },
    {
      columnName: 'Baki Debet',
      fieldName: 'bakiDebet',
      tdType: TdTypes.text
    },
    {
      columnName: 'Jatuh Tempo (Rp)',
      fieldName: 'jatuhTempo',
      tdType: TdTypes.text
    },
    {
      columnName: 'Tunggakan (Hari)',
      fieldName: 'tunggakan',
      tdType: TdTypes.text
    },
    {
      columnName: 'Kol Saat Ini',
      fieldName: 'kolSaatIni',
      tdType: TdTypes.text
    },
    {
      columnName: 'Kol Max',
      fieldName: 'kolMax',
      tdType: TdTypes.text
    },
    {
      columnName: 'Tgl Kol Max',
      fieldName: 'tglKolMax',
      tdType: TdTypes.text
    },
    {
      columnName: 'Freq. Restruktur',
      fieldName: 'restruktur',
      tdType: TdTypes.text
    }
  ]

  tableConfigsRO: ITableConfig[] = [
    {
      columnName: "Process",
      fieldName: "process",
      tdType: TdTypes.text
    },
    {
      columnName: "Kendaraan",
      fieldName: "kendaraan",
      tdType: TdTypes.text
    },
    {
      columnName: 'OTR (Rp)',
      fieldName: 'otr',
      tdType: TdTypes.dateTime
    },
    {
      columnName: 'PH (Rp)',
      fieldName: 'ph',
      tdType: TdTypes.text
    },
    {
      columnName: 'OS/PH (Rp)',
      fieldName: 'osph',
      tdType: TdTypes.text
    },
    {
      columnName: 'Tenor (Bln)',
      fieldName: 'tenor',
      tdType: TdTypes.text
    },
    {
      columnName: 'Angsuran/bln (Rp)',
      fieldName: 'angsuran',
      tdType: TdTypes.text
    },
    {
      columnName: 'Status Angsuran',
      fieldName: 'statusAngsuran',
      tdType: TdTypes.text
    },
    {
      columnName: 'Keterangan Reject',
      fieldName: 'keteranganReject',
      tdType: TdTypes.text
    }
  ]

  tableConfigsTotalAngsuran: ITableConfig[] = [
    {
      columnName: "Keterangan",
      fieldName: "keterangan",
      tdType: TdTypes.text
    },
    {
      columnName: "Nominal (Rp)",
      fieldName: "nominal",
      tdType: TdTypes.text
    }
  ]

  tableConfigsDaftarJaminan: ITableConfig[] = [
    {
      columnName: "Jenis Angunan",
      fieldName: "jenisAngunan",
      tdType: TdTypes.text
    },
    {
      columnName: "Nilai Angunan (Rp)",
      fieldName: "nilaiAngunan",
      tdType: TdTypes.text
    },
    {
      columnName: "Bukti Kepemilikan",
      fieldName: "buktiKepemilikan",
      tdType: TdTypes.text
    }
  ]

  constructor() {
    this.dataLoading = false;
    this.data = {
      riwayatAktif: [
        {
          lembaga: "PT. Adira Dinamika MF",
          jenisFasilitas: "",
          tanggalBuka: "",
          status: "",
          plafond: "",
          bakiDebet: "",
          jatuhTempo: "",
          tunggakan: "",
          kolSaatIni: "",
          kolMax: "",
          tglKolMax: "",
          restruktur: ""
        }
      ],
      riwayatNonAktif: [
        {
          lembaga: "PT. Bank Artos Indonesia",
          jenisFasilitas: "",
          tanggalBuka: "",
          status: "",
          plafond: "",
          bakiDebet: "",
          jatuhTempo: "",
          tunggakan: "",
          kolSaatIni: "",
          kolMax: "",
          tglKolMax: "",
          restruktur: ""
        }
      ],
      repeatOrder: [
        {
          process: "Existing",
          kendaraan: "",
          otr: "",
          ph: "",
          osph: "",
          tenor: "",
          angsuran: "",
          statusAngsuran: "",
          keteranganReject: ""
        }
      ],
      totalAngsuran: [
        {
          keterangan: "Angsuran yang Diajukan",
          nominal: "9.754.000"
        }
      ],
      daftarKepemilikan: [
        {
          jenisAngunan: "Kendaraan Bermotor",
          nilaiAngunan: "14.000.000",
          buktiKepemilikan: "90002281108686"
        }
      ],
      keteranganCMO: "",
      keteranganBM: [],
      keteranganRM: [],
      keteranganDD: [],
      keteranganD1: [],
      keteranganD2: []
    }
  }
}
