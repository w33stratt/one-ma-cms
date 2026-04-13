import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TitleHeaderComponent } from '../../../../../components/title-header/title-header.component';
import { CommonModule } from '@angular/common';

interface SlikGroup {
  title: string;
  items: {
    name: string;
    individuId: number;
    downloadable: boolean;
  }[];
}

@Component({
  selector: 'app-detail-slik',
  standalone: true,
  imports: [TitleHeaderComponent, CommonModule],
  templateUrl: './detail-slik.component.html',
  styleUrl: './detail-slik.component.scss'
})
export class DetailSlikComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  backLink: string = '/';
  appId: string = '';

  slikData: SlikGroup[] = [];

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('appid') || '';
    if (this.appId) {
      this.backLink = `/list-approval/detail-approval-bm/${this.appId}`;
    }

    // Dummy data
    this.slikData = [
      {
        title: 'View SLIK Konsumen',
        items: [
          { name: 'View Individu', individuId: 4904, downloadable: true },
          { name: 'View Individu', individuId: 4905, downloadable: false },
        ],
      },
      {
        title: 'View SLIK Summary Konsumen',
        items: [
          { name: 'View Individu', individuId: 4902, downloadable: true },
          { name: 'View Individu', individuId: 4903, downloadable: false },
        ],
      },
    ];
  }

  onDownload(individuId: number): void {
    console.log(`Downloading file for individu ${individuId} (App ID: ${this.appId})`);
  }

  getIconPath(iconName: string): string {
    return `assets/icons/${iconName}.svg`;
  }
}
