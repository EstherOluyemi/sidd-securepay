import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeveloperIntegration } from './developer-integration';

describe('DeveloperIntegration', () => {
  let component: DeveloperIntegration;
  let fixture: ComponentFixture<DeveloperIntegration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeveloperIntegration],
    }).compileComponents();

    fixture = TestBed.createComponent(DeveloperIntegration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
