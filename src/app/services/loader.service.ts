import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private apiCount = 0;

  private _isLoading = new BehaviorSubject<boolean>(false);
  private _isTableLoading = new BehaviorSubject<boolean>(false);

  isLoading = this._isLoading.asObservable();
  isTableLoading = this._isTableLoading.asObservable();

  showGlobalLoader() {
    if (this.apiCount === 0) {
      this._isLoading.next(true);
    }
    this.apiCount++;
  }

  hideGlobalLoader() {
    this.apiCount--;
    if (this.apiCount === 0) {
      this._isLoading.next(false);
    }
  }

  showTableLoader() {
    if (this.apiCount === 0) {
      this._isTableLoading.next(true);
    }
    this.apiCount++;
  }

  hideTableLoader() {
    this.apiCount--;
    if (this.apiCount === 0) {
      this._isTableLoading.next(false);
    }
  }
}
