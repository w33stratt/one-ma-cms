import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PenyimpanganComponent } from './penyimpangan.component';

describe('PenyimpanganComponent', () => {
  let component: PenyimpanganComponent;
  let fixture: ComponentFixture<PenyimpanganComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PenyimpanganComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PenyimpanganComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
