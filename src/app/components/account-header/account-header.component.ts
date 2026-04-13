import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLock, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { UserProfileDTO } from '../../store/user-profile/user-profile.models';
import { FormsModule } from '@angular/forms';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { BcafModalComponent } from '../bcaf-modal/bcaf-modal.component';
import { LogoutModalConfig } from '../../utilities/const';
import { AuthService } from '../../services/auth/auth-service';
import { Store } from '@ngxs/store';
import { ToastrService } from 'ngx-toastr';
import { Logout } from '../../store/auth/auth.actions';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-account-header',
  standalone: true,
  imports: [FontAwesomeModule, CommonModule, FormsModule, NgSelectModule],
  templateUrl: './account-header.component.html',
  styleUrl: './account-header.component.scss'
})
export class AccountHeaderComponent implements OnChanges {
  @Input() userProfile: UserProfileDTO | null = null;
  @Input() loading = false;
  @Input() error: string | null = null;
  @Output() roleChanged = new EventEmitter<string>();

  fa = { faUserCircle, faLock };

  showMenu = false;
  modalRef!: BsModalRef;
  selectedRole = '';
  roles: string[] = [];

  private readonly modalService = inject(BsModalService);
  private readonly authService = inject(AuthService);
  private readonly store = inject(Store);
  private readonly toast = inject(ToastrService);

  ngOnChanges() {
    if (this.userProfile?.jabatans?.length) {
      this.roles = this.userProfile.jabatans.map(j => j.jabatan_name);
      if (!this.selectedRole) {
        this.selectedRole = this.roles[0];
        this.roleChanged.emit(this.selectedRole);
      }
    }
  }

  onRoleChange(role: string) {
    this.selectedRole = role;
    this.roleChanged.emit(role);
  }

  onLogout = () => {
    this.showMenu = !this.showMenu;
    const config: ModalOptions<BcafModalComponent> = LogoutModalConfig;
    this.modalRef = this.modalService.show(BcafModalComponent, config);

    this.modalRef.content.action.subscribe((action: any) => {
      if (action === 'confirm') {
        this.store.dispatch(new Logout());
      }
      this.modalRef.hide();
    });
  };
}
