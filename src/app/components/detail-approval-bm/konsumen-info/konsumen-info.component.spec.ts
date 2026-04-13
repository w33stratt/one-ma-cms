import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KonsumenInfoComponent } from './konsumen-info.component';

describe('KonsumenInfoComponent', () => {
  let component: KonsumenInfoComponent;
  let fixture: ComponentFixture<KonsumenInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KonsumenInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KonsumenInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
