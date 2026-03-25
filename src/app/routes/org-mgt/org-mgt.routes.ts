import { Routes } from '@angular/router';
import { OrgMgtAboutOrg } from './about-org/about-org';
import { OrgMgtUsers } from './users/users';

export const routes: Routes = [
  { path: 'about-org', component: OrgMgtAboutOrg },
  { path: 'users', component: OrgMgtUsers },
];
