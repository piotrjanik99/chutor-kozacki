import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeselaComponent } from './wesela.component';

describe('WeselaComponent', () => {
  let component: WeselaComponent;
  let fixture: ComponentFixture<WeselaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeselaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeselaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
