import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchlistKendaraanDetailComponent } from './watchlist-kendaraan-detail.component';

describe('WatchlistKendaraanDetailComponent', () => {
  let component: WatchlistKendaraanDetailComponent;
  let fixture: ComponentFixture<WatchlistKendaraanDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchlistKendaraanDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WatchlistKendaraanDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
