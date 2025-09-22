import { TestBed } from '@angular/core/testing';

import { WishlistservService } from './wishlistserv.service';

describe('WishlistservService', () => {
  let service: WishlistservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WishlistservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
