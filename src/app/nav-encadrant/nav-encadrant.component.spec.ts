import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavEncadrantComponent } from './nav-encadrant.component';

describe('NavEncadrantComponent', () => {
  let component: NavEncadrantComponent;
  let fixture: ComponentFixture<NavEncadrantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavEncadrantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavEncadrantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
