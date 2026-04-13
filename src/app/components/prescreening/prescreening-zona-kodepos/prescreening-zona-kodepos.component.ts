import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Zone } from '../../../utilities/const';
import { zone as zoneConfig } from '../../../utilities/const';

@Component({
  selector: 'app-prescreening-zona-kodepos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prescreening-zona-kodepos.component.html',
  styleUrl: './prescreening-zona-kodepos.component.scss'
})

export class PrescreeningZonaKodeposComponent {
  @Input() zone: Zone;
  @Input() kodePos: string;
  config = zoneConfig;

  constructor() {
    this.zone = 'RED';
    this.kodePos = '12310'
  }

}
