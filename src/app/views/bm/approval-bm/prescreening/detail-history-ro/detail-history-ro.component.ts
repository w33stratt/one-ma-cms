import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ITableConfig, TdTypes } from '../../../../../components/custom-table/custom-table.type';
import { CommonModule } from '@angular/common';
import { CustomTableComponent } from '../../../../../components/custom-table/custom-table.component';

interface HistoryROExisting {
  process: string;
  noKontrak: string;
  mobilTahun: string;
  harga: string;
  ph: string;
  os: string;
  angsuran: number;
  tenor: number;
  ovdMax: number;
  firstOvd: string;
  lastOvd: string;
  statusAngsuran: string;
  cabangMarketing: string;
}

interface HistoryROInProgress {
  process: string;
  mid: string;
  appId: string;
  mobilTahun: string;
  harga: string;
  ph: string;
  os: string;
  angsuran: number;
  tenor: number;
  ovdMax: number;
  firstOvd: string;
  lastOvd: string;
  statusAngsuran: string;
  cabangMarketing: string;
}

interface HistoryROReject {
  process: string;
  nik: string;
  namaCMO: string;
  cabangMarketing: string;
  alasanReject: string;
}

@Component({
  selector: 'app-detail-history-ro',
  standalone: true,
  imports: [CommonModule, CustomTableComponent],
  templateUrl: './detail-history-ro.component.html',
  styleUrls: ['./detail-history-ro.component.scss']
})
export class DetailHistoryRoComponent {
  @Input() appId?: string;
  @Output() action = new EventEmitter<string>();

  constructor(public bsModalRef: BsModalRef) { }

  // Table configurations Konsumen
  tableConfigsExisting: ITableConfig[] = [
    { columnName: 'Process', fieldName: 'process', tdType: TdTypes.text, width: '100px' },
    { columnName: 'No. Kontrak', fieldName: 'noKontrak', tdType: TdTypes.text, width: '120px' },
    { columnName: 'Mobil & Tahun', fieldName: 'mobilTahun', tdType: TdTypes.text, width: '180px' },
    { columnName: 'Harga OTR (Rp)', fieldName: 'harga', tdType: TdTypes.text, width: '140px' },
    { columnName: 'PH (Rp)', fieldName: 'ph', tdType: TdTypes.text, width: '120px' },
    { columnName: 'OS/PH Real (Rp)', fieldName: 'os', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Angs. ke', fieldName: 'angsuran', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Tenor (Bln)', fieldName: 'tenor', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Ovd Max (Hari)', fieldName: 'ovdMax', tdType: TdTypes.text, width: '120px' },
    { columnName: 'First Ovd', fieldName: 'firstOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Last Ovd', fieldName: 'lastOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Status Angsuran', fieldName: 'statusAngsuran', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Cabang Marketing', fieldName: 'cabangMarketing', tdType: TdTypes.text, width: '150px' },
  ];

  tableConfigsInProgress: ITableConfig[] = [
    { columnName: 'Process', fieldName: 'process', tdType: TdTypes.text, width: '100px' },
    { columnName: 'MID', fieldName: 'mid', tdType: TdTypes.text, width: '100px' },
    { columnName: 'APP ID', fieldName: 'appId', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Mobil & Tahun', fieldName: 'mobilTahun', tdType: TdTypes.text, width: '180px' },
    { columnName: 'Harga OTR (Rp)', fieldName: 'harga', tdType: TdTypes.text, width: '140px' },
    { columnName: 'PH (Rp)', fieldName: 'ph', tdType: TdTypes.text, width: '120px' },
    { columnName: 'OS/PH Real (Rp)', fieldName: 'os', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Angs. ke', fieldName: 'angsuran', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Tenor (Bln)', fieldName: 'tenor', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Ovd Max (Hari)', fieldName: 'ovdMax', tdType: TdTypes.text, width: '120px' },
    { columnName: 'First Ovd', fieldName: 'firstOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Last Ovd', fieldName: 'lastOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Status Angsuran', fieldName: 'statusAngsuran', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Cabang Marketing', fieldName: 'cabangMarketing', tdType: TdTypes.text, width: '150px' },
  ];

  tableConfigsReject: ITableConfig[] = [
    { columnName: 'Process', fieldName: 'process', tdType: TdTypes.text, width: '100px' },
    { columnName: 'NIK', fieldName: 'nik', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Nama CMO', fieldName: 'namaCMO', tdType: TdTypes.text, width: '150px' },
    { columnName: 'Cabang Marketing', fieldName: 'cabangMarketing', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Alasan Reject', fieldName: 'alasanReject', tdType: TdTypes.text, width: '180px' },
  ];


  // Table configurations Pasangan
  tableConfigsExistingPasangan: ITableConfig[] = [
    { columnName: 'Process', fieldName: 'process', tdType: TdTypes.text, width: '100px' },
    { columnName: 'No. Kontrak', fieldName: 'noKontrak', tdType: TdTypes.text, width: '120px' },
    { columnName: 'Mobil & Tahun', fieldName: 'mobilTahun', tdType: TdTypes.text, width: '180px' },
    { columnName: 'Harga OTR (Rp)', fieldName: 'harga', tdType: TdTypes.text, width: '140px' },
    { columnName: 'PH (Rp)', fieldName: 'ph', tdType: TdTypes.text, width: '120px' },
    { columnName: 'OS/PH Real (Rp)', fieldName: 'os', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Angs. ke', fieldName: 'angsuran', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Tenor (Bln)', fieldName: 'tenor', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Ovd Max (Hari)', fieldName: 'ovdMax', tdType: TdTypes.text, width: '120px' },
    { columnName: 'First Ovd', fieldName: 'firstOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Last Ovd', fieldName: 'lastOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Status Angsuran', fieldName: 'statusAngsuran', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Cabang Marketing', fieldName: 'cabangMarketing', tdType: TdTypes.text, width: '150px' },
  ];

  tableConfigsInProgressPasangan: ITableConfig[] = [
    { columnName: 'Process', fieldName: 'process', tdType: TdTypes.text, width: '100px' },
    { columnName: 'MID', fieldName: 'mid', tdType: TdTypes.text, width: '100px' },
    { columnName: 'APP ID', fieldName: 'appId', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Mobil & Tahun', fieldName: 'mobilTahun', tdType: TdTypes.text, width: '180px' },
    { columnName: 'Harga OTR (Rp)', fieldName: 'harga', tdType: TdTypes.text, width: '140px' },
    { columnName: 'PH (Rp)', fieldName: 'ph', tdType: TdTypes.text, width: '120px' },
    { columnName: 'OS/PH Real (Rp)', fieldName: 'os', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Angs. ke', fieldName: 'angsuran', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Tenor (Bln)', fieldName: 'tenor', tdType: TdTypes.text, width: '100px' },
    { columnName: 'Ovd Max (Hari)', fieldName: 'ovdMax', tdType: TdTypes.text, width: '120px' },
    { columnName: 'First Ovd', fieldName: 'firstOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Last Ovd', fieldName: 'lastOvd', tdType: TdTypes.text, width: '130px' },
    { columnName: 'Status Angsuran', fieldName: 'statusAngsuran', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Cabang Marketing', fieldName: 'cabangMarketing', tdType: TdTypes.text, width: '150px' },
  ];

  // Dummy data
  existingList: HistoryROExisting[] = [
    {
      process: 'Existing',
      noKontrak: 'CNTR-0001',
      mobilTahun: 'Toyota Avanza 2021',
      harga: '230.000.000',
      ph: '10.000.000',
      os: '120.000.000',
      angsuran: 8,
      tenor: 36,
      ovdMax: 10,
      firstOvd: '2023-06-10',
      lastOvd: '2024-02-12',
      statusAngsuran: 'Lancar',
      cabangMarketing: 'Jakarta Selatan'
    }
  ];

  inProgressList: HistoryROInProgress[] = [
    {
      process: 'In Progress',
      mid: '4067242',
      appId: '4567242',
      mobilTahun: 'Toyota Avanza 2021',
      harga: '230.000.000',
      ph: '10.000.000',
      os: '120.000.000',
      angsuran: 8,
      tenor: 36,
      ovdMax: 10,
      firstOvd: '2023-06-10',
      lastOvd: '2024-02-12',
      statusAngsuran: 'Lancar',
      cabangMarketing: 'Jakarta Selatan'
    },
    {
      process: 'In Progress',
      mid: '4067242',
      appId: '4567242',
      mobilTahun: 'Toyota Avanza 2021',
      harga: '230.000.000',
      ph: '10.000.000',
      os: '120.000.000',
      angsuran: 8,
      tenor: 36,
      ovdMax: 10,
      firstOvd: '2023-06-10',
      lastOvd: '2024-02-12',
      statusAngsuran: 'Lancar',
      cabangMarketing: 'Jakarta Selatan'
    }
  ];

  rejectList: HistoryROReject[] = [
    {
      process: 'Reject',
      nik: '3673011607930005',
      namaCMO: 'Harianto',
      cabangMarketing: 'Pondok Indah I',
      alasanReject: 'Terdapat Watchlist',
    },
    {
      process: 'Reject',
      nik: '3673011607930005',
      namaCMO: 'Harianto',
      cabangMarketing: 'Pondok Indah I',
      alasanReject: 'Terdapat Watchlist',
    }
  ];

  existingListPasangan: HistoryROExisting[] = [
    {
      process: 'Existing',
      noKontrak: 'CNTR-0001',
      mobilTahun: 'Toyota Avanza 2021',
      harga: '230.000.000',
      ph: '10.000.000',
      os: '120.000.000',
      angsuran: 8,
      tenor: 36,
      ovdMax: 10,
      firstOvd: '2023-06-10',
      lastOvd: '2024-02-12',
      statusAngsuran: 'Lancar',
      cabangMarketing: 'Jakarta Selatan'
    }
  ];

  inProgressListPasangan: HistoryROInProgress[] = [
    {
      process: 'In Progress',
      mid: '4067242',
      appId: '4567242',
      mobilTahun: 'Toyota Avanza 2021',
      harga: '230.000.000',
      ph: '10.000.000',
      os: '120.000.000',
      angsuran: 8,
      tenor: 36,
      ovdMax: 10,
      firstOvd: '2023-06-10',
      lastOvd: '2024-02-12',
      statusAngsuran: 'Lancar',
      cabangMarketing: 'Jakarta Selatan'
    },
    {
      process: 'In Progress',
      mid: '4067242',
      appId: '4567242',
      mobilTahun: 'Toyota Avanza 2021',
      harga: '230.000.000',
      ph: '10.000.000',
      os: '120.000.000',
      angsuran: 8,
      tenor: 36,
      ovdMax: 10,
      firstOvd: '2023-06-10',
      lastOvd: '2024-02-12',
      statusAngsuran: 'Lancar',
      cabangMarketing: 'Jakarta Selatan'
    }
  ];

  close(): void {
    this.bsModalRef.hide();
  }
}
