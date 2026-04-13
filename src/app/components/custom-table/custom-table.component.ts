import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { faCircleCheck, faCircleXmark, faEdit } from '@fortawesome/free-solid-svg-icons';
import { ActionTexts, ITableConfig, TdTypes } from './custom-table.type';
import { LoaderService } from '../../services/loader.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-custom-table',
  standalone: true,
  imports: [CommonModule, NgxSpinnerModule, FontAwesomeModule, DatePipe],
  templateUrl: './custom-table.component.html',
  styleUrl: './custom-table.component.scss',
  providers: [NgxSpinnerService]
})
export class CustomTableComponent implements OnInit {
  fa = {
    faEdit,
    faCircleCheck,
    faCircleXmark,
  };

  TdTypes = TdTypes;
  ActionTexts = ActionTexts;

  _selected: any[] = [];
  sortOrder: 'asc' | 'desc' = 'asc';
  selectedRadioMap: { [key: string]: any } = {};

  @Input() tableKey = '';
  @Input()
  tableData: any[] = [];

  @Input()
  tableConfigs: ITableConfig[] = [];

  @Input()
  isLoading: boolean = false;

  @Input() headerColor: 'blue' | 'gray' = 'blue';

  @Input() rowColor: 'default' | 'gray' = 'default';

  @Output()
  actionClick: EventEmitter<{ action: string, data: any }> = new EventEmitter<{ action: string, data: any }>();

  @Output()
  selectionChange: EventEmitter<any[]> = new EventEmitter<any[]>();


  constructor(
    private readonly spinner: NgxSpinnerService,
    public loaderService: LoaderService
  ) { }

  ngOnInit(): void {
    this.spinner.show();
  }

  toggleSelectRadio(row: any) {
    this.selectedRadioMap[this.tableKey] = row;
    this.selectionChange.emit([row]);
  }

  isRadioSelected(row: any): boolean {
    return this.selectedRadioMap[this.tableKey] === row;
  }


  sortBy(fieldName: string) {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  }

  isAllSelected() {
    const numSelected = this.selected.length;
    const numRows = this.tableData.length;
    return (numSelected === numRows) && (numRows != 0);
  }

  toggleSelectAll() {
    if (this.isAllSelected()) {
      this._selected = [];
    } else {
      this.tableData.forEach(row => this.select(row));
    }
    this.selectionChange.emit(this.selected);
  }

  toggleSelect(row: any) {
    if (this.isSelected(row)) {
      this._selected = this._selected.filter(selectedRow => selectedRow !== row);
    } else {
      this._selected.push(row);
    }
    this.selectionChange.emit(this.selected);
  }

  isSelected(row: any): boolean {
    return this._selected.includes(row);
  }

  select(row: any) {
    if (!this.isSelected(row)) {
      this._selected.push(row);
    }
  }

  get selected(): any[] {
    return this._selected;
  }

  deliveryStatus(data: string): string {
    if (data === 'DELIVERY_FAILED') {
      return 'Gagal'
    } else if (data === 'DELIVERY_PREPARATION') {
      return 'Harus disiapkan'
    } else if (data === 'DELIVERY_SUCCESS') {
      return 'Sudah diterima'
    } else if (data === 'DELIVERY_PROCESS') {
      return 'Sedang diantar'
    } else if (data === 'DELIVERY_READY') {
      return 'Siap diantar'
    } else {
      return ''
    }
  }

  actionClickHandle(action: string, data: any) {
    this.actionClick.emit({ action, data });
  }

  getStatusText(status: number): string {
    return status === 1 ? 'Aktif' : 'Tidak Aktif';
  }

  clearSelection() {
    this._selected = [];
    this.selectionChange.emit(this._selected);
  }

  getKewenanganText(kewenangan: { cluster: string }[]): string {
    if (!Array.isArray(kewenangan)) return '-';
    return kewenangan.map(k => `Cluster ${k.cluster}`).join(', ');
  }

  isTruthy(v: any): boolean {
    return v === true || v === 1 || v === '1' || String(v).toLowerCase() === 'y' || String(v).toLowerCase() === 'true';
  }

}
