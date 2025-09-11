import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainPopUpComponent } from './main-pop-up.component';

describe('MainPopUpComponent', () => {
  let component: MainPopUpComponent;
  let fixture: ComponentFixture<MainPopUpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPopUpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainPopUpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
