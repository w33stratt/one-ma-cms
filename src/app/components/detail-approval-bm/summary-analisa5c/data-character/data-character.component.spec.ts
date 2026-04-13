import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCharacterComponent } from './data-character.component';

describe('DataCharacterComponent', () => {
  let component: DataCharacterComponent;
  let fixture: ComponentFixture<DataCharacterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCharacterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCharacterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
