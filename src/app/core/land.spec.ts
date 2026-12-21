import { TestBed } from '@angular/core/testing';
import { Land } from './land.service';

describe('Land', () => {
  let service: Land;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Land);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
