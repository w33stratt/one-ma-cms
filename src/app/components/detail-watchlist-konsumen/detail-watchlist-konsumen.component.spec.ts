import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailWatchlistKonsumenComponent } from './detail-watchlist-konsumen.component';

describe('DetailWatchlistKonsumenComponent', () => {
  let component: DetailWatchlistKonsumenComponent;
  let fixture: ComponentFixture<DetailWatchlistKonsumenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailWatchlistKonsumenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailWatchlistKonsumenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
