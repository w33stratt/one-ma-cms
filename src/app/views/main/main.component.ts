import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AccountHeaderComponent } from '../../components/account-header/account-header.component';
import { MenuItemComponent } from '../../components/menu-item/menu-item.component';
import { UserProfileState } from '../../store/user-profile/user-profile.state';
import { MenuDTO, UserProfileDTO } from '../../store/user-profile/user-profile.models';
import { LoadUserProfile, ResetStateUserProfile } from '../../store/user-profile/user-profile.actions';
import { RefreshToken } from '../../store/auth/auth.actions';
import { firstValueFrom, Subject } from 'rxjs';
import { CommonModule } from '@angular/common';
import { AuthState } from '../../store/auth/auth.state';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [AccountHeaderComponent, MenuItemComponent, CommonModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent implements OnInit, OnDestroy {
  private readonly toast = inject(ToastrService);
  private readonly router = inject(Router);
  private readonly store = inject(Store);
  private readonly destroy$ = new Subject<void>();

  readonly userProfile = this.store.selectSignal(UserProfileState.getUserProfile);
  readonly userLoading = this.store.selectSignal(UserProfileState.isLoading);
  readonly userError = this.store.selectSignal(UserProfileState.getError);

  private readonly selectedRole = signal<string>('');

  readonly menus = computed<MenuDTO[]>(() => {
    const profile: UserProfileDTO | null = this.userProfile();
    const role = this.selectedRole();
    if (!profile || !role) return [];

    const jabatan = profile.jabatans.find(j => j.jabatan_name === role);
    if (!jabatan) return [];

    return jabatan.menus
      .filter(m => m.name_type === 'User')
      .map(m => ({
        menu_name: m.menu_name,
        menu_path: m.menu_path,
        menu_desc: m.menu_desc,
        slug: m.slug,
        menu_sort: m.menu_sort,
        name_type: m.name_type,
        sub_menu: m.sub_menu,
        access_level: m.access_level,
        access: m.access,
      }));
  });

  ngOnInit(): void {
    this.store.dispatch(new LoadUserProfile("User")).subscribe(() => {
      console.log('State setelah dispatch:', this.userProfile());
    });
  }

  onRoleChanged(role: string) {
    this.selectedRole.set(role);
  }

  trackByIndex(index: number, _item: unknown) {
    return index;
  }

  isRefreshing = false;
  success: boolean | null = null;

  async refreshToken() {
    this.isRefreshing = true;
    this.success = null;

    try {
      const result = await firstValueFrom(
        this.store.dispatch(new RefreshToken())
      );

      const newToken = this.store.selectSnapshot(AuthState.token);
      if (newToken) {
        this.success = true;
        this.toast.success('Refresh token berhasil');
      } else {
        this.success = false;
        this.toast.error('Refresh token gagal');
      }
    } catch (err) {
      this.success = false;
      this.toast.error('Refresh token gagal');
    } finally {
      this.isRefreshing = false;
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(new ResetStateUserProfile());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
