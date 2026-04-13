import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'title-header',
  standalone: true,
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: './title-header.component.html',
  styleUrls: ['./title-header.component.scss'],
})
export class TitleHeaderComponent {
  @Input() menu = {
    title: '',
    link: '',
  };
  faArrowLeft = faArrowLeft;
}
