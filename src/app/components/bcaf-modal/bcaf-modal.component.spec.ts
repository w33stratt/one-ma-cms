import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BcafModalComponent } from './bcaf-modal.component';

describe('BcafModalComponent', () => {
  let component: BcafModalComponent;
  let fixture: ComponentFixture<BcafModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BcafModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BcafModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
