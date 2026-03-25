import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { PageHeader } from '@shared';

import { OrgMgtAboutOrg } from './about-org';

describe('OrgMgtAboutOrg', () => {
  let component: OrgMgtAboutOrg;
  let fixture: ComponentFixture<OrgMgtAboutOrg>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [PageHeader],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OrgMgtAboutOrg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
