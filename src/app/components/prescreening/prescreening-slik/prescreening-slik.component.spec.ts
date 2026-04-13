import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescreeningSlikComponent } from './prescreening-slik.component';

describe('PrescreeningSlikComponent', () => {
  let component: PrescreeningSlikComponent;
  let fixture: ComponentFixture<PrescreeningSlikComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrescreeningSlikComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrescreeningSlikComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
