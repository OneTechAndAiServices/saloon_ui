import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CustomizerSettingsService } from '../../customizer-settings/customizer-settings.service';
import { AuthService, RegisterDto } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-sign-up',
    standalone: true,
    imports: [RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, FormsModule, NgIf],
    templateUrl: './sign-up.component.html',
    styleUrl: './sign-up.component.scss'
})
export class SignUpComponent {
    hide = true;
    firstName = '';
    lastName = '';
    email = '';
    password = '';
    confirmPassword = '';
    loading = false;
    error: string | null = null;

    constructor(
        public themeService: CustomizerSettingsService,
        private authService: AuthService,
        private router: Router
    ) {}

    register() {
        this.loading = true;
        this.error = null;
        const dto: RegisterDto = {
            email: this.email,
            password: this.password,
            confirmPassword: this.confirmPassword,
            firstName: this.firstName,
            lastName: this.lastName
        };
        this.authService.register(dto).subscribe({
            next: (res: any) => {
                // Optionally store token if returned
                if (res && res.token) {
                    localStorage.setItem('token', res.token);
                    this.router.navigate(['/dashboard']);
                } else {
                    this.router.navigate(['/authentication']); // Go to login if no token
                }
                this.loading = false;
            },
            error: (err) => {
                this.error = err?.error?.message || 'Registration failed.';
                this.loading = false;
            }
        });
    }
}