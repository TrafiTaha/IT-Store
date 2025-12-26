import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimonialEditorComponent } from './testimonial-editor.component';

describe('TestimonialEditorComponent', () => {
  let component: TestimonialEditorComponent;
  let fixture: ComponentFixture<TestimonialEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TestimonialEditorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestimonialEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
