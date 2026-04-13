import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { TitleHeaderComponent } from '../../../components/title-header/title-header.component';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadApprovals, ResetApprovalState } from '../../../store/approval/approval.actions';
import { Store } from '@ngxs/store';
import { ApprovalState } from '../../../store/approval/approval.state';
import { LoadBranches } from '../../../store/branch/branch.actions';
import { BranchState } from '../../../store/branch/branch.state';
import { Subject } from 'rxjs';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-approval-bm',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FontAwesomeModule,
    TitleHeaderComponent,
    NgSelectModule
  ],
  templateUrl: './approval-bm.component.html',
  styleUrl: './approval-bm.component.scss'
})
export class ApprovalBmComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();

  fa = { faSearch, faFilter };
  selectedCabang: string = 'ALL';
  searchTerm = '';

  private readonly store = inject(Store);
  approvals = this.store.selectSignal(ApprovalState.approvals);
  branches = this.store.selectSignal(BranchState.branches);
  loading = this.store.selectSignal(ApprovalState.isLoading);

  cabangLoaded = false;

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.loadApprovals();
  }

  loadApprovals(branchId?: string, page = 0, size = 20) {
    this.store.dispatch(
      new LoadApprovals(
        this.searchTerm.trim() || undefined,
        branchId,
        page,
        size
      )
    );
  }

  onCabangDropdownOpen() {
    if (!this.cabangLoaded) {
      this.store.dispatch(new LoadBranches({ page: 0, perPage: 1000 }));
      this.cabangLoaded = true;
    }
  }

  onCabangChange(branchCode: string) {
    this.selectedCabang = branchCode;
    let branchId: string | undefined = undefined;
    if (branchCode !== 'ALL') {
      const selected = this.branches().find(b => b.branchCode === branchCode);
      branchId = selected?.id;
    }

    this.loadApprovals(branchId);
  }

  get branchOptions() {
    const base = [{ branchCode: 'ALL', branchName: 'Semua Cabang' }];
    return this.cabangLoaded ? [...base, ...this.branches()] : base;
  }

  onSearch(event: Event) {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.loadApprovals();
  }

  openAppDetail(appId: string) {
    this.router.navigate(['detail-approval-bm', appId], { relativeTo: this.route });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Entry': return 'Entry';
      case 'AWC': return 'AWC';
      case 'Revisi Kontrak': return 'Revisi Kontrak';
      default: return 'status-default';
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(new ResetApprovalState());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
