import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private api: ApiService) {}

  getUsers(): Observable<User[]> {
    return this.api.get<User[]>('user');
  }

  getUserById(id: number): Observable<User> {
    return this.api.get<User>(`user/${id}`);
  }

  addUser(user: User): Observable<User> {
    return this.api.post<User>('user', user);
  }

  updateUser(user: User): Observable<User> {
    return this.api.put<User>(`user/${user.id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.api.delete<void>(`user/${id}`);
  }

  getRoles(): Observable<string[]> {
    return this.api.get<string[]>('role');
  }
}
