import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SetError } from '../../store/error/error.actions';
import { ErrorState } from '../../store/error/error.state';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-page-error',
  imports: [AsyncPipe],
  templateUrl: './page-error.component.html',
  styleUrl: './page-error.component.scss'
})
export class PageErrorComponent implements OnInit {
  errorCode$!: Observable<string | number>;
  errorMessage$!: Observable<string>;

  constructor(private readonly store: Store, private readonly route: ActivatedRoute) {
    this.errorCode$ = this.store.select(select(ErrorState.code));
    this.errorMessage$ = this.store.select(select(ErrorState.message));
  }

  ngOnInit() {
    const code = this.route.snapshot.paramMap.get('errorCode') ?? '404';
    this.store.dispatch(new SetError(code));

    if (code === '403') {
      setTimeout(() => {
        window.location.href = environment.ssoApiUrl;
      }, 1000);
    }
  }
}
