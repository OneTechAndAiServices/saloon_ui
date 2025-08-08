import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { User, UserService } from './user.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-user-add',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule, NgIf],
  templateUrl: './user-add.component.html',
  styleUrl: './user-add.component.scss'
})
export class UserAddComponent implements OnInit {
  userForm!: FormGroup;
  loading = false;
  error: string | null = null;
  isEdit = false;
  userId: number | null = null;
  roles: string[] = [];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.userForm = this.fb.group({
      id: [0],
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      role: ['', Validators.required]
    });

    this.getRoles();

    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
        this.userId = +params['id'];
        this.loadUser(this.userId);
      }
    });
  }
  getRoles() {
  this.userService.getRoles().subscribe({
    next: roles => this.roles = roles,
    complete: () => console.log('Roles loaded',this.roles),
    error: () => this.roles = []
  });
}
  loadUser(id: number) {
    this.loading = true;
    this.userService.getUserById(id).subscribe({
      next: user => {
        this.userForm.patchValue(user);
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load user.';
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.userForm.invalid) return;
    this.loading = true;
    const user: User = this.userForm.value;
    const request = this.isEdit ? this.userService.updateUser(user) : this.userService.addUser(user);
    request.subscribe({
      next: () => {
        this.router.navigate(['/dashboard/user/list']);
      },
      error: () => {
        this.error = this.isEdit ? 'Failed to update user.' : 'Failed to add user.';
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/dashboard/user/list']);
  }
}
