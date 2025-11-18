import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeEncadrantComponent } from './home-encadrant.component';

describe('HomeEncadrantComponent', () => {
  let component: HomeEncadrantComponent;
  let fixture: ComponentFixture<HomeEncadrantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeEncadrantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeEncadrantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
