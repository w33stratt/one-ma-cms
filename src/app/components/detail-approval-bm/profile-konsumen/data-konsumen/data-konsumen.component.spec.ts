import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataKonsumenComponent } from './data-konsumen.component';

describe('DataKonsumenComponent', () => {
  let component: DataKonsumenComponent;
  let fixture: ComponentFixture<DataKonsumenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataKonsumenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataKonsumenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
