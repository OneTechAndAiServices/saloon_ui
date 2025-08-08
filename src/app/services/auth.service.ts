import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface RegisterDto {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private api: ApiService) { }

  register(registerDto: RegisterDto): Observable<any> {
    return this.api.post('auth/register', registerDto);
  }

  login(loginDto: LoginDto): Observable<any> {
    return this.api.post('auth/login', loginDto);
  }
}
