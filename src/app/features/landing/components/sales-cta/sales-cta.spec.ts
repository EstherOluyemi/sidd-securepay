import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalesCta } from './sales-cta';

describe('SalesCta', () => {
  let component: SalesCta;
  let fixture: ComponentFixture<SalesCta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesCta],
    }).compileComponents();

    fixture = TestBed.createComponent(SalesCta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
