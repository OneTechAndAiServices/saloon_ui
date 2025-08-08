import { Routes } from '@angular/router';
import { UserPageComponent } from './user-page.component';
import { UserListComponent } from './user-list.component';
import { UserAddComponent } from './user-add.component';
import { UserViewComponent } from './user-view.component';

export const userRoutes: Routes = [
  {
    path: '',
    component: UserPageComponent,
    children: [
      { path: 'list', component: UserListComponent },
      { path: 'add', component: UserAddComponent },
      { path: 'view/:id', component: UserViewComponent }
    ]
  }
]; 