import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OstatkiComponent } from './ostatki.component';

describe('OstatkiComponent', () => {
  let component: OstatkiComponent;
  let fixture: ComponentFixture<OstatkiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OstatkiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OstatkiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
