import { Component } from '@angular/core';
import { CustomTableComponent } from "../../../../components/custom-table/custom-table.component";
import { PaginationComponent } from "../../../../components/pagination/pagination.component";
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ITableConfig, TdTypes } from '../../../../components/custom-table/custom-table.type';

@Component({
  selector: 'app-credit-analyst-pending',
  standalone: true,
  imports: [CustomTableComponent, PaginationComponent, CommonModule],
  templateUrl: './credit-analyst-pending.component.html',
  styleUrl: './credit-analyst-pending.component.scss'
})
export class CreditAnalystPendingComponent {
  listData: any;
  isLoading: boolean;

  paginationParams = {
    totalRecord: 0,
    page: 1,
    pageSize: 10
  };

  constructor(private router: Router) {
    this.isLoading = false;
    this.listData = [
      {
        appId: "99001",
        namaKonsumen: "Ahmad Fandy Akbar",
        cabang: "9760 - KKB Pondok Indah",
        namaCMO: "Rana Hafiz",
        createdDate: "06-07-2025 10:30:32",
      },
      {
        appId: "99002",
        namaKonsumen: "Tonni Matius",
        cabang: "9760 - KKB Pondok Indah",
        namaCMO: "Tommi Mateo",
        createdDate: "06-07-2025 10:38:00",
      }
    ]
  }

  tableConfigs: ITableConfig[] = [
    {
      columnName: "APP ID",
      fieldName: "appId",
      tdType: TdTypes.text,
    },
    {
      columnName: "Nama Konsumen",
      fieldName: "namaKonsumen",
      tdType: TdTypes.text,
    },
    {
      columnName: 'Cabang',
      fieldName: 'cabang',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Nama CMO',
      fieldName: 'namaCMO',
      tdType: TdTypes.text,
    },
    {
      columnName: 'Tanggal / Waktu Aplikasi Masuk',
      fieldName: 'createdDate',
      tdType: TdTypes.dateTime,
    },
    {
      columnName: 'Action',
      fieldName: "",
      tdType: TdTypes.actionGet,
    },
  ]

  getReviewPending(action: { action: string, data: any }) {
    if (action.action === 'Detail') {
      this.router.navigate(['/credit-analyst/pending/', action.data.appId]);
    }
  }

  onPageSizeChange(size: number) {
    this.paginationParams.pageSize = size;
    this.paginationParams.page = 1;
  }

  onActivePageChange(page: number) {
    this.paginationParams.page = page;
  }

}
