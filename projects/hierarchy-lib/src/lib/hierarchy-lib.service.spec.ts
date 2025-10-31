import { TestBed } from '@angular/core/testing';

import { HierarchyLibService } from './hierarchy-lib.service';

describe('HierarchyLibService', () => {
  let service: HierarchyLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HierarchyLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
