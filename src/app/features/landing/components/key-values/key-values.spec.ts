import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KeyValues } from './key-values';

describe('KeyValues', () => {
  let component: KeyValues;
  let fixture: ComponentFixture<KeyValues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyValues],
    }).compileComponents();

    fixture = TestBed.createComponent(KeyValues);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
