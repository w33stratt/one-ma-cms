import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { v4 as uuid } from 'uuid';

const sessionId = uuid();
const serverURL = environment.socketUrl;

@Injectable({
  providedIn: 'root'
})
export class StompService {

}
