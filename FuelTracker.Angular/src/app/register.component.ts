import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  email = '';
  password = '';
  confirmPassword = '';
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {
    this.auth.fetchCsrfToken().subscribe();
  }

  onRegister() {
    console.log('Register button clicked', this.email);
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }
    this.auth.register(this.email, this.password).subscribe({
      next: () => {
        console.log('Registration successful');
        this.error = null;
        this.router.navigate(['/']);
      },
      error: err => {
        console.error('Registration error:', err);
        this.error = 'Registration failed';
      },
    });
  }
}
