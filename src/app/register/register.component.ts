import { Component } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  email = '';
  password = '';
  name = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.error = '';
    this.authService.register({ id: 0, email: this.email, password: this.password, name: this.name, profileUrl: '' })
      .subscribe({
        next: () => {
          this.router.navigate(['/login'], { replaceUrl: true }); // navigate to login after successful registration
        },
        error: err => {
          this.error = err?.error?.message || 'Registration failed. Please try again.';
        }
      });
  }
}
