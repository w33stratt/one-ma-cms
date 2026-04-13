import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ITableConfig, TdTypes } from '../../custom-table/custom-table.type';
import { CustomTableComponent } from '../../custom-table/custom-table.component';

interface matchingData {
  id: string;
  nama: string;
  nik: string;
  tanggalLahir: string;
  tempatLahir: string;
  alasanReject: string;
  sumber: string;
  penyimpanagan: string;
}

@Component({
  selector: 'app-detail-matching-external',
  imports: [CustomTableComponent],
  templateUrl: './detail-matching-external.component.html',
  styleUrl: './detail-matching-external.component.scss'
})
export class DetailMatchingExternalComponent {
  @Input() appId?: string;
  @Output() action = new EventEmitter<string>();

  tableConfigsKonsumen: ITableConfig[] = [
    { columnName: '', fieldName: 'select', tdType: TdTypes.radio, width: '50px' },
    { columnName: 'Nama', fieldName: 'nama', tdType: TdTypes.text, width: '200px' },
    { columnName: 'NIK', fieldName: 'nik', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Tanggal Lahir', fieldName: 'tanggalLahir', tdType: TdTypes.date, width: '140px' },
    { columnName: 'Tempat Lahir', fieldName: 'tempatLahir', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Tindak Kejahatan / Alasan Reject', fieldName: 'alasanReject', tdType: TdTypes.text, width: '240px' },
    { columnName: 'Sumber Data', fieldName: 'sumber', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Penyimpangan', fieldName: 'penyimpangan', tdType: TdTypes.text, width: '180px' },
  ];

  tableConfigsPasangan: ITableConfig[] = [
    { columnName: '', fieldName: 'select', tdType: TdTypes.radio, width: '50px' },
    { columnName: 'Nama', fieldName: 'nama', tdType: TdTypes.text, width: '200px' },
    { columnName: 'NIK', fieldName: 'nik', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Tanggal Lahir', fieldName: 'tanggalLahir', tdType: TdTypes.date, width: '140px' },
    { columnName: 'Tempat Lahir', fieldName: 'tempatLahir', tdType: TdTypes.text, width: '140px' },
    { columnName: 'Tindak Kejahatan / Alasan Reject', fieldName: 'alasanReject', tdType: TdTypes.text, width: '240px' },
    { columnName: 'Sumber Data', fieldName: 'sumber', tdType: TdTypes.text, width: '160px' },
    { columnName: 'Penyimpangan', fieldName: 'penyimpangan', tdType: TdTypes.text, width: '180px' },
  ];

  konsumenList: matchingData[] = [
    {
      id: '1',
      nama: 'Achmad Fandhy Akhbar',
      nik: '3673011607930005',
      tempatLahir: 'Bandung',
      tanggalLahir: '1991-09-20',
      alasanReject: '',
      sumber: '',
      penyimpanagan: ''
    },
    {
      id: '2',
      nama: 'Achmad Fandhy Akhbar',
      nik: '3673011607930005',
      tanggalLahir: '1991-09-20',
      tempatLahir: 'Bandung',
      alasanReject: '',
      sumber: '',
      penyimpanagan: ''
    }
  ];

  pasanganList: matchingData[] = [
    {
      id: '1',
      nama: 'Nike Zef',
      nik: '78334548595929007',
      tanggalLahir: '1991-09-20',
      tempatLahir: 'Jakarta',
      alasanReject: '',
      sumber: '',
      penyimpanagan: ''
    },
    {
      id: '2',
      nama: 'Nike Zef',
      nik: '78334548595929007',
      tanggalLahir: '1991-09-20',
      tempatLahir: 'Jakarta',
      alasanReject: '',
      sumber: '',
      penyimpanagan: ''
    }
  ];

  close(): void {
    this.action.emit('close');
  }
}
