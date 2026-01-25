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
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, LogoComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit, OnDestroy {
  email = '';
  password = '';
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
    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        this.isLoading = false;
        // Navigate to dashboard on successful login
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading = false;
        // Handle error - show user-friendly message
        if (error.error && error.error.detail) {
          this.errorMessage = error.error.detail;
        } else if (error.error && error.error.email) {
          this.errorMessage = error.error.email[0];
        } else if (error.error && error.error.password) {
          this.errorMessage = error.error.password[0];
        } else if (error.status === 401) {
          this.errorMessage = 'Invalid email or password';
        } else if (error.status === 0) {
          this.errorMessage = 'Unable to connect to server. Please check if the backend is running.';
        } else {
          this.errorMessage = 'An error occurred. Please try again.';
        }
        console.error('Login error:', error);
      }
    });
  }
}

