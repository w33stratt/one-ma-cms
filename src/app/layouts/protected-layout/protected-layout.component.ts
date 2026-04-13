import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { faBell, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { Store } from '@ngxs/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthState } from '../../store/auth/auth.state';
import { InitAuth } from '../../store/auth/auth.actions';

@Component({
  selector: 'app-protected-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './protected-layout.component.html',
  styleUrl: './protected-layout.component.scss'
})
export class ProtectedLayoutComponent implements OnInit {
  fa = { faBell, faChevronLeft };

  private readonly router = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly store = inject(Store);

  validatingToken = toSignal(this.store.select(AuthState.validatingToken));

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        window.scrollTo({ top: 0 });
      }
    });
  }

  ngOnInit() {
    this.store.dispatch(
      new InitAuth(this.activeRoute.snapshot.queryParams, this.router.url)
    );
  }
}
