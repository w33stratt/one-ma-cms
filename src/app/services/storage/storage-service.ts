import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

const LOCAL = 'local';
type StorageType = 'local' | 'session' | 'cookie';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  constructor(private readonly cookieService: CookieService) { }

  public set(key: string, value: string | object, storageType?: StorageType) {
    const encodedKey = this.encode(key);
    const encodedValue = this.encode(value);
    if (storageType === 'local') {
      localStorage.setItem(encodedKey, encodedValue);
    } else if (storageType === 'session') {
      sessionStorage.setItem(encodedKey, encodedValue);
    } else {
      this.cookieService.set(encodedKey, encodedValue, { secure: true, sameSite: 'Strict', path: '/' });
    }
  }

  public get(key: string, storageType?: StorageType) {
    const encodedKey = this.encode(key);
    if (storageType === 'local') {
      return this.decode(localStorage.getItem(encodedKey));
    } else if (storageType === 'session') {
      return this.decode(sessionStorage.getItem(encodedKey));
    } else {
      return this.decode(this.cookieService.get(encodedKey));
    }
  }

  public remove(key: string, storageType?: StorageType) {
    const encodedKey = this.encode(key);
    if (storageType === 'local') {
      localStorage.removeItem(encodedKey);
    } else if (storageType === 'session') {
      sessionStorage.removeItem(encodedKey);
    } else {
      this.cookieService.delete(encodedKey);
    }
  }

  public clearSessionStorage() {
    sessionStorage.clear();
  }

  private encode(target: any) {
    const type = typeof target;
    let encodeTarget = '';
    if (type === 'string') {
      encodeTarget = target;
    } else if (type === 'object') {
      encodeTarget = JSON.stringify(target);
    }
    const encoded = btoa(encodeTarget);
    return encoded;
  }

  private isObjectString(string: string): boolean {
    try {
      JSON.parse(string);
      return true;
    } catch (e: unknown) {
      console.error('Failed to parse JSON string:', e);
      return false;
    }
  }

  private decode(decodedTarget: string | null) {
    if (!decodedTarget) return null;
    let decoded = '';
    try {
      decoded = atob(decodedTarget);
    } catch (e) {
      console.error('Failed to decode base64:', e);
      return null;
    }
    if (this.isObjectString(decoded)) {
      return JSON.parse(decoded);
    } else {
      return decoded;
    }
  }
}
