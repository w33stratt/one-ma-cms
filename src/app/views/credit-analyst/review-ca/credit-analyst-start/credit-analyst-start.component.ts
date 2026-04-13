import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-credit-analyst-start',
  standalone: true,
  imports: [],
  templateUrl: './credit-analyst-start.component.html',
  styleUrl: './credit-analyst-start.component.scss'
})
export class CreditAnalystStartComponent {

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute
  ){

  }
  
    openSearchApplication() {
    this.router.navigate(['search'], { relativeTo: this.activeRoute });
  }
  openGetApplication(){}
}
