import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarMenuComponent } from "../../sidebar-menu/sidebar-menu.component";
import { AccountHeaderComponent } from '../../account-header/account-header.component';


@Component({
  selector: 'app-dekstop-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarMenuComponent, AccountHeaderComponent],
  templateUrl: './dekstop-layout.component.html',
  styleUrl: './dekstop-layout.component.scss'
})
export class DekstopLayoutComponent {

}
