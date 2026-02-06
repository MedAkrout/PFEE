import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class AuthComponent {
  isRegister = false;
  loginForm: FormGroup;
  registerForm: FormGroup;
  showLoginPassword = false;
  showRegisterPassword = false;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    // Login Form
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });

    // Register Form
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  toggle() {
    this.isRegister = !this.isRegister;
    // Reset forms when toggling
    this.loginForm.reset();
    this.registerForm.reset();
    this.showLoginPassword = false;
    this.showRegisterPassword = false;
  }

  toggleLoginPassword() {
    this.showLoginPassword = !this.showLoginPassword;
  }

  toggleRegisterPassword() {
    this.showRegisterPassword = !this.showRegisterPassword;
  }

  onLogin() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const credentials = this.loginForm.value;
      
      console.log('Login:', credentials);
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        // Add your authentication logic here
        // this.authService.login(credentials).subscribe(...);
      }, 1500);
    } else {
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
    }
  }

  onRegister() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const userData = this.registerForm.value;
      
      console.log('Register:', userData);
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        // Add your registration logic here
        // this.authService.register(userData).subscribe(...);
      }, 1500);
    } else {
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
    }
  }

  signInWithGoogle() {
    console.log('Sign in with Google');
    // Add Google OAuth logic
  }

  signInWithGitHub() {
    console.log('Sign in with GitHub');
    // Add GitHub OAuth logic
  }
}