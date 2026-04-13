import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MenuDTO } from '../../store/user-profile/user-profile.models';

@Component({
  selector: 'menu-item',
  standalone: true,
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.scss'],
})
export class MenuItemComponent {
  @Input() menu!: MenuDTO;

  constructor(
    private readonly toast: ToastrService,
    private readonly router: Router
  ) { }

  private readonly menuImages: Record<string, string> = {
    Approval: 'assets/icons/Approval.svg',
    Inquiry: 'assets/icons/Inquiry.svg',
    Profile: 'assets/icons/profile.png',
    Settings: 'assets/images/settings.png',
  };

  get imageSrc(): string {
    console.log(this.menu);
    return this.menuImages[this.menu.menu_name] || 'assets/icons/Approval.svg';
  }

  openPage() {
    if (!this.menu.menu_path) {
      this.toast.error(`Page ${this.menu.menu_name} Not Found`);
    } else {
      this.router.navigate([this.menu.menu_path]);
    }
  }
}
