import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotesCmoComponent } from './notes-cmo.component';

describe('NotesCmoComponent', () => {
  let component: NotesCmoComponent;
  let fixture: ComponentFixture<NotesCmoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotesCmoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotesCmoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
