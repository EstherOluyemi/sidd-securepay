import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BusinessResults } from './business-results';

describe('BusinessResults', () => {
  let component: BusinessResults;
  let fixture: ComponentFixture<BusinessResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessResults],
    }).compileComponents();

    fixture = TestBed.createComponent(BusinessResults);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
