import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TitleHeaderComponent } from "../../../components/title-header/title-header.component";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-inquiry-list',
  standalone: true,
  imports: [CommonModule, TitleHeaderComponent, FaIconComponent],
  templateUrl: './inquiry-list.component.html',
  styleUrl: './inquiry-list.component.scss'
})
export class InquiryListComponent {

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ){

  }

  fa = { faSearch, faFilter };

  onSearch() {}

  openDetail(appId:any) {
    this.router.navigate(['detail-inquiry/701213'], { relativeTo: this.route });
  }


}
