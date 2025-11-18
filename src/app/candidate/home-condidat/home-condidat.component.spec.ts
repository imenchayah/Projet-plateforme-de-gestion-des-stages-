import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeCondidatComponent } from './home-condidat.component';

describe('HomeCondidatComponent', () => {
  let component: HomeCondidatComponent;
  let fixture: ComponentFixture<HomeCondidatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeCondidatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeCondidatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
