import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { PageHeader } from '@shared';

interface UserItem {
  firstName: string;
  lastName: string;
  role: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-users',
  standalone: true,
  templateUrl: './users.html',
  imports: [
    MatTableModule,
    MatSortModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    PageHeader,
  ],
})
export class OrgMgtUsers implements AfterViewInit {
  displayedColumns: string[] = ['firstName', 'lastName', 'role', 'status', 'action'];

  dataSource = new MatTableDataSource<UserItem>([
    {
      firstName: 'John',
      lastName: 'Doe',
      role: 'Admin',
      status: 'Active',
    },
    {
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'Manager',
      status: 'Inactive',
    },
    {
      firstName: 'Michael',
      lastName: 'Brown',
      role: 'Editor',
      status: 'Active',
    },
    {
      firstName: 'Emily',
      lastName: 'Wilson',
      role: 'User',
      status: 'Inactive',
    },
  ]);

  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  viewUser(user: UserItem): void {
    console.log('View', user);
  }

  editUser(user: UserItem): void {
    console.log('Edit', user);
  }

  deleteUser(user: UserItem): void {
    console.log('Delete', user);
  }
}
