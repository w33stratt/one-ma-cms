import { ApplicationConfig, importProvidersFrom, isDevMode, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { NgxsModule } from '@ngxs/store';
import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgxsLoggerPluginModule } from '@ngxs/logger-plugin';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ModalModule } from 'ngx-bootstrap/modal';
import toastrConfig from './config/toastr.config';
import { AuthState } from './store/auth/auth.state';
import { TokenInterceptor } from './interceptor/token.interceptor';
import { ErrorState } from './store/error/error.state';
import { UserProfileState } from './store/user-profile/user-profile.state';
import { ApprovalState } from './store/approval/approval.state';
import { BranchState } from './store/branch/branch.state';
import { NgxsStoragePluginModule, StorageOption } from '@ngxs/storage-plugin';
import { SummaryApprovalState } from './store/summary-approval/summary-approval.state';
import { PrescreeningApprovalState } from './store/prescreening-approval/prescreening-approval.state';
import { MatchingKendaraanApprovalState } from './store/matching-kendaraan/matching-kendaraan.state';
import { DetailPengajuanApprovalState } from './store/detail-pengajuan/detail-pengajuan.state';
import { FileState } from './store/file/file.state';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    provideAnimations(),
    importProvidersFrom(
      NgxsModule.forRoot([
        ErrorState,
        AuthState,
        UserProfileState,
        ApprovalState,
        BranchState,
        SummaryApprovalState,
        PrescreeningApprovalState,
        MatchingKendaraanApprovalState,
        DetailPengajuanApprovalState,
        FileState
      ], { developmentMode: isDevMode() }),
      NgxsStoragePluginModule.forRoot({
        keys: [AuthState, UserProfileState],
        storage: StorageOption.LocalStorage
      }),
      NgxsLoggerPluginModule.forRoot({ disabled: !isDevMode() }),
      NgxsReduxDevtoolsPluginModule.forRoot({ disabled: !isDevMode() }),
      ToastrModule.forRoot(toastrConfig),
      NgxSpinnerModule,
      ModalModule.forRoot()
    ),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true,
    },
  ]
};
