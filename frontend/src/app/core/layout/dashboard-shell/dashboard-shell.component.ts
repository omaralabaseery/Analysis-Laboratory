import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { TranslationService } from '../../../shared/services/translation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard-shell',
  imports: [CommonModule, RouterOutlet, HeaderComponent],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.scss'
})
export class DashboardShellComponent implements OnInit, OnDestroy {
  currentLanguage: 'en' | 'ar' = 'en';
  private translationSub?: Subscription;
  private readonly hideHeaderPaths = [
    'account-management',
    'accounting',
    'reports',
    'inventory',
    'clinic-management',
    'lab-management',
    'tracing',
    'settings'
  ];

  constructor(
    private router: Router,
    private translationService: TranslationService
  ) {}

  ngOnInit() {
    this.currentLanguage = this.translationService.getCurrentLanguageValue();
    this.translationSub = this.translationService.getCurrentLanguage().subscribe(lang => {
      this.currentLanguage = lang;
    });
  }

  ngOnDestroy() {
    this.translationSub?.unsubscribe();
  }

  get showHeader(): boolean {
    const url = this.router.url;
    return !this.hideHeaderPaths.some(path => url.includes(`/${path}`));
  }
}

