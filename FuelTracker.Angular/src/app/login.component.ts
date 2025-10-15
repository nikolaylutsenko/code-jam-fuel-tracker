
import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  password = '';
  error: string | null = null;
  isLoggedIn;

  constructor(private auth: AuthService, private router: Router) {
    this.isLoggedIn = this.auth.isLoggedIn$;
    this.auth.fetchCsrfToken().subscribe();
  }

  onLogin() {
    console.log('Login button clicked', this.email);
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        console.log('Login successful');
        this.error = null;
        this.router.navigate(['/']);
      },
      error: err => {
        console.error('Login error:', err);
        this.error = 'Login failed';
      },
    });
  }

  onLogout() {
    this.auth.logout().subscribe();
  }
}
