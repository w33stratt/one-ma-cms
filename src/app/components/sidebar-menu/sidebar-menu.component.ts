import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faCaretRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-sidebar-menu',
  standalone: true,
  imports: [CommonModule, FaIconComponent],
  templateUrl: './sidebar-menu.component.html',
  styleUrl: './sidebar-menu.component.scss'
})
export class SidebarMenuComponent {
  
  fa = { faCaretRight };

  toggleSideMenu(){}
}
