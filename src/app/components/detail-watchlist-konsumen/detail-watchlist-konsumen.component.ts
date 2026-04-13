import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CustomTableComponent } from '../custom-table/custom-table.component';
import { ITableConfig, TdTypes } from '../custom-table/custom-table.type';
import { BsModalRef } from 'ngx-bootstrap/modal';

interface WatchlistData {
  id: string;
  custId: string;
  nik: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string;
  alasan: string;
  alasanReject: string;
  sumber: string;
}

@Component({
  selector: 'app-detail-watchlist-konsumen',
  standalone: true,
  imports: [CommonModule, CustomTableComponent],
  templateUrl: './detail-watchlist-konsumen.component.html',
  styleUrl: './detail-watchlist-konsumen.component.scss'
})
export class DetailWatchlistKonsumenComponent {
  @Input() appId?: string;
  @Output() action = new EventEmitter<string>();

  constructor(
    public bsModalRef: BsModalRef,
  ) {
  }

  tableConfigsKonsumen: ITableConfig[] = [
    {
      columnName: '',
      fieldName: 'select',
      tdType: TdTypes.radio,
      width: '50px'
    },
    { columnName: 'Cust. ID', fieldName: 'custId', tdType: TdTypes.text, width: '120px' },
    { columnName: 'NIK', fieldName: 'nik', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Nama', fieldName: 'nama', tdType: TdTypes.text, width: '200px' },
    { columnName: 'Tempat Lahir', fieldName: 'tempatLahir', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Tanggal Lahir', fieldName: 'tanggalLahir', tdType: TdTypes.date, width: '140px' },
    { columnName: 'Alasan', fieldName: 'alasan', tdType: TdTypes.text, width: '180px' },
    { columnName: 'Alasan Reject Real', fieldName: 'alasanReject', tdType: TdTypes.text, width: '250px' },
    { columnName: 'Sumber Data Real', fieldName: 'sumber', tdType: TdTypes.text, width: '180px' },
  ];

  tableConfigsPasangan: ITableConfig[] = [
    {
      columnName: '',
      fieldName: 'select',
      tdType: TdTypes.radio,
      width: '50px'
    },
    { columnName: 'Cust. ID', fieldName: 'custId', tdType: TdTypes.text, width: '120px' },
    { columnName: 'NIK', fieldName: 'nik', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Nama', fieldName: 'nama', tdType: TdTypes.text, width: '200px' },
    { columnName: 'Tempat Lahir', fieldName: 'tempatLahir', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Tanggal Lahir', fieldName: 'tanggalLahir', tdType: TdTypes.date, width: '140px' },
    { columnName: 'Alasan', fieldName: 'alasan', tdType: TdTypes.text, width: '180px' },
    { columnName: 'Alasan Reject Real', fieldName: 'alasanReject', tdType: TdTypes.text, width: '250px' },
    { columnName: 'Sumber Data Real', fieldName: 'sumber', tdType: TdTypes.text, width: '180px' },
  ];

  konsumenList: WatchlistData[] = [
    {
      id: '1',
      custId: '57850204',
      nik: '3673011607930005',
      nama: 'Achmad Fandhy Akhbar',
      tempatLahir: 'Bandung',
      tanggalLahir: '1991-09-20',
      alasan: 'PEP',
      alasanReject: 'Bupati Pati',
      sumber: 'OJK'
    },
    {
      id: '2',
      custId: '57850204',
      nik: '3673011607930005',
      nama: 'Achmad Fandhy Akhbar',
      tempatLahir: 'Bandung',
      tanggalLahir: '1991-09-20',
      alasan: 'Repo',
      alasanReject: 'Dugaan Tindak Pidana Korupsi',
      sumber: 'OJK/PPATK-2'
    }
  ];

  pasanganList: WatchlistData[] = [
    {
      id: '1',
      custId: '62850333',
      nik: '78334548595929007',
      nama: 'Nike Zef',
      tempatLahir: 'Jakarta',
      tanggalLahir: '1991-09-20',
      alasan: 'Repo',
      alasanReject: 'Anggota DPR RI',
      sumber: 'OJK'
    },
    {
      id: '2',
      custId: '44850130',
      nik: '78334548595929007',
      nama: 'Nike Zef',
      tempatLahir: 'Jakarta',
      tanggalLahir: '1991-09-20',
      alasan: 'PEP',
      alasanReject: 'Dugaan Tindak Pidana Korupsi',
      sumber: 'OJK/PPATK-2'
    }
  ];

  close(): void {
    this.bsModalRef.hide();
  }
}
