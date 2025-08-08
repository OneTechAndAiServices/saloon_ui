import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CustomizerSettingsService } from '../../customizer-settings/customizer-settings.service';
import { AuthService, LoginDto } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-sign-in',
    standalone: true,
    imports: [RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, FormsModule, NgIf],
    templateUrl: './sign-in.component.html',
    styleUrl: './sign-in.component.scss'
})
export class SignInComponent {
    hide = true;
    email = '';
    password = '';
    loading = false;
    error: string | null = null;

    constructor(
        public themeService: CustomizerSettingsService,
        private authService: AuthService,
        private router: Router
    ) {}

    login() {
        this.loading = true;
        this.error = null;
        const dto: LoginDto = { email: this.email, password: this.password };
        this.authService.login(dto).subscribe({
            next: (res: any) => {
                debugger
                // Store the full response as 'user' and the token as 'token'
                if (res && res.Token) {
                    localStorage.setItem('token', res.Token);
                    localStorage.setItem('user', JSON.stringify(res));
                    this.router.navigate(['/dashboard']);
                } else {
                    this.error = 'Invalid response from server.';
                }
                this.loading = false;
            },
            error: (err) => {
                this.error = err?.error?.message || 'Login failed.';
                this.loading = false;
            }
        });
    }
}