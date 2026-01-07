import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from '../../../core/layout/header/header.component';
import { LogoComponent } from '../../../shared/components/logo/logo.component';
import { TranslationService, Translations } from '../../../shared/services/translation.service';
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
  private translationSub?: Subscription;

  constructor(
    private router: Router,
    public translationService: TranslationService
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
    // TODO: Implement authentication logic
    console.log('Login:', { email: this.email, password: this.password });
    // After successful login, set authentication and navigate to dashboard
    localStorage.setItem('isAuthenticated', 'true');
    this.router.navigate(['/dashboard']);
  }
}

