import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from '../../../core/layout/header/header.component';
import { LogoComponent } from '../../../shared/components/logo/logo.component';
import { TranslationService, Translations } from '../../../shared/services/translation.service';
import { AuthService } from '../../../shared/services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, LogoComponent],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit, OnDestroy {
  name = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  translations: Translations;
  currentLanguage: 'en' | 'ar' = 'en';
  isLoading = false;
  errorMessage = '';
  private translationSub?: Subscription;

  constructor(
    private router: Router,
    public translationService: TranslationService,
    private authService: AuthService
  ) {
    // Initialize translations immediately
    this.translations = this.translationService.getTranslations();
    this.currentLanguage = this.translationService.getCurrentLanguageValue();
  }

  ngOnInit() {
    this.translationSub = this.translationService.getCurrentLanguage().subscribe(lang => {
      this.currentLanguage = lang;
      this.translations = this.translationService.getTranslations();
    });
  }

  ngOnDestroy() {
    this.translationSub?.unsubscribe();
  }

  onSubmit() {
    // Validate form
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage = 'Password must be at least 8 characters long';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.signup({
      name: this.name,
      email: this.email,
      phone: this.phone || '',
      password: this.password,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (response) => {
        this.isLoading = false;
        // Navigate to dashboard on successful signup
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading = false;
        // Handle error - show user-friendly message
        if (error.error && error.error.password) {
          if (Array.isArray(error.error.password)) {
            this.errorMessage = error.error.password[0];
          } else {
            this.errorMessage = error.error.password;
          }
        } else if (error.error && error.error.email) {
          if (Array.isArray(error.error.email)) {
            this.errorMessage = error.error.email[0];
          } else {
            this.errorMessage = error.error.email;
          }
        } else if (error.error && error.error.name) {
          if (Array.isArray(error.error.name)) {
            this.errorMessage = error.error.name[0];
          } else {
            this.errorMessage = error.error.name;
          }
        } else if (error.status === 0) {
          this.errorMessage = 'Unable to connect to server. Please check if the backend is running.';
        } else {
          this.errorMessage = 'An error occurred during registration. Please try again.';
        }
        console.error('Signup error:', error);
      }
    });
  }
}

