import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailSlikComponent } from './detail-slik.component';

describe('DetailSlikComponent', () => {
  let component: DetailSlikComponent;
  let fixture: ComponentFixture<DetailSlikComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailSlikComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailSlikComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
