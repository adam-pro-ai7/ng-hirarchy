import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HierarchyLibComponent } from './hierarchy-lib.component';

describe('HierarchyLibComponent', () => {
  let component: HierarchyLibComponent;
  let fixture: ComponentFixture<HierarchyLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HierarchyLibComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HierarchyLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
