import { Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SummaryAnalisa5cComponent } from '../../../../components/detail-approval-bm/summary-analisa5c/summary-analisa5c.component';
import { KonsumenInfoComponent } from '../../../../components/detail-approval-bm/konsumen-info/konsumen-info.component';
import { SummaryAwalComponent } from '../../../../components/detail-approval-bm/summary-awal/summary-awal.component';
import { SummaryPrescreeningComponent } from '../../../../components/detail-approval-bm/summary-prescreening/summary-prescreening.component';
import { ProfileKonsumenComponent } from '../../../../components/detail-approval-bm/profile-konsumen/profile-konsumen.component';
import { PenyimpanganComponent } from '../../../../components/detail-approval-bm/penyimpangan/penyimpangan.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { DocumentUploadModalComponent } from '../../../../components/document-upload-modal/document-upload-modal.component';
import { DocumentTypeFormComponent } from '../../../../components/document-type-form/document-type-form.component';
import { Store } from '@ngxs/store';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { SummaryApprovalState } from '../../../../store/summary-approval/summary-approval.state';
import { HistoryGroup } from '../../../../store/summary-approval/summary-approval.models';
import { filter, Observable, Subject, takeUntil } from 'rxjs';
import { HistoryApprovalComponent } from '../../../../components/detail-approval-bm/history-approval/history-approval.component';
import { AsyncPipe, CommonModule } from '@angular/common';
import { SummaryPrescreeningKendaraanComponent } from '../../../../components/detail-approval-bm/summary-prescreening-kendaraan/summary-prescreening-kendaraan.component';
import { NotesCmoComponent } from '../../../../components/notes-cmo/notes-cmo.component';
import { ClearSummaryApproval, FetchSummaryApproval, LockApproval, SaveApprovalDraft, UnlockApproval, UpdateApprovalDescription } from '../../../../store/summary-approval/summary-approval.action';
import { SummaryApprovalService } from './services/summary-approval.service';
import { environment } from '../../../../../environments/environment';

const BASE_API_URL = environment.baseApiUrl;

@Component({
  selector: 'app-summary-approval',
  standalone: true,
  imports: [CommonModule, AsyncPipe, HistoryApprovalComponent, SummaryAnalisa5cComponent, KonsumenInfoComponent, SummaryAwalComponent, SummaryPrescreeningComponent, ProfileKonsumenComponent, PenyimpanganComponent, NotesCmoComponent, HistoryApprovalComponent, SummaryPrescreeningKendaraanComponent],
  templateUrl: './summary-approval.component.html',
  styleUrl: './summary-approval.component.scss'
})
export class SummaryApprovalComponent implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroy$ = new Subject<void>();

  historyGroups$: Observable<HistoryGroup[]> = this.store.select(SummaryApprovalState.historyGroups);
  loadingHistory$: Observable<any> = this.store.select(SummaryApprovalState.loading);
  errorHistory$: Observable<any> = this.store.select(SummaryApprovalState.error);

  unlocking$ = this.store.select(SummaryApprovalState.unlocking);
  unlockError$ = this.store.select(SummaryApprovalState.unlockError);


  @ViewChild('approvalBMSlideup')
  approvalBMSlideup!: ElementRef<HTMLDivElement>;
  modalRef!: BsModalRef;
  isCameraOpen!: boolean;
  appId: string = '';

  //> LOGIC FOR MULTIPLE UPLOAD FILE
  currentFile = '';
  selectedDocIdx!: number | null;
  triggerDoc: keyof typeof this.doc = "KK";
  triggerDocType = [];
  doc = {
    KK: [{ fileSrc: '', doctype: '', otherName: '' }],
    KEPEMILIKAN_REKENING_BANK: [{ fileSrc: '', doctype: '', otherName: '' }],
  }

  constructor(
    private readonly modalService: BsModalService,
    private readonly summaryService: SummaryApprovalService
  ) { }

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('appid') || '';
    if (this.appId) {
      this.store.dispatch(new LockApproval(this.appId));
      this.store.dispatch(new FetchSummaryApproval(this.appId));
      window.addEventListener('beforeunload', this.onBeforeUnload);
      this.router.events
        .pipe(
          takeUntil(this.destroy$),
          filter(event => event instanceof NavigationStart)
        )
        .subscribe(() => {
          this.unlockIfNeeded();
        });
    }
  }

  private unlockIfNeeded() {
    if (!this.appId) return;
    this.store.dispatch(new UnlockApproval(this.appId));
  }

  private readonly onBeforeUnload = () => {
    this.unlockIfNeeded();
  };

  onApproval(type: any) {
    this.toggleApprovalForm();
  }

  toggleApprovalForm() {
    this.approvalBMSlideup.nativeElement.classList.toggle('show');
  }

  closeApprovalForm() {
    this.approvalBMSlideup.nativeElement.classList.remove('show');
  }

  openCaptureOptionModal = () => {
    this.modalRef = this.modalService.show(DocumentUploadModalComponent, {
      class: 'upload-modal',
    });
    // Handle Camera Action
    this.modalRef.content.action.subscribe((action: any) => {
      if (action === 'camera') {
        this.modalRef.hide();
        this.toggleCamera();
      }
    });
    // Handle Upload Action
    this.handleUploadAction();
  };

  toggleCamera() {
    this.isCameraOpen = !this.isCameraOpen;
  }

  handleUploadAction = () => {
    this.modalRef.content.uploadedFile.subscribe((file: string) => {
      this.currentFile = file;
      this.modalRef.hide();
      // show document type modal
      this.selectDocType(file);
    });
  }

  selectDocType(file: string) {
    this.modalRef = this.modalService.show(DocumentTypeFormComponent, {
      class: 'modal-dialog-centered',
      initialState: {
        fileSrc: file,
        docTypes: this.triggerDocType
      }
    });

    this.modalRef.content.action.subscribe((action: any) => {
      if (action.type === 'cancel') {
        this.modalRef.hide()
      } else if (action.type === 'save') {
        const data = {
          fileSrc: file,
          doctype: action.data.docType,
          otherName: action.data.otherName
        }
        this.saveFile(data);
        this.modalRef.hide();
      }
    })
  }

  onDescriptionChange(desc: string) {
    this.store.dispatch(new UpdateApprovalDescription(desc));
    this.autoSave();
  }

  saveFile(data: any) {
    if (typeof this.selectedDocIdx === 'number') {
      this.doc[this.triggerDoc][this.selectedDocIdx] = data;
    } else {
      this.doc[this.triggerDoc].push(data);
    }
    this.selectedDocIdx = null;
    this.autoSave();
  }

  autoSave() {
    if (!this.appId) return;
    const dataToSave = {
      approvalDescription: this.store.selectSnapshot(SummaryApprovalState.approvalDescription),
      uploadedDocs: this.doc,
    };
    this.store.dispatch(new SaveApprovalDraft(this.appId, dataToSave));
  }

  ngOnDestroy(): void {
    this.unlockIfNeeded();
    window.removeEventListener('beforeunload', this.onBeforeUnload);
    this.store.dispatch(new ClearSummaryApproval());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
