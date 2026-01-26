import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslationService, Translations } from '../../shared/services/translation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  translations: Translations;
  currentLanguage: 'en' | 'ar' = 'en';
  private translationSub?: Subscription;

  // Top row folders (4 folders)
  topRowFolders = [
    { 
      key: 'reports',
      label: 'Report', 
      path: '/dashboard/reports',
      color: '#438DA6', // Teal/blue
      gradientStart: '#84B7EA',
      gradientEnd: '#5D87FF',
      icon: 'assets/images/folder-report.svg'
    },
    { 
      key: 'labManagement',
      label: 'Lab Management', 
      path: '/dashboard/lab-management',
      color: '#34C759', // Green
      gradientStart: '#6FE776',
      gradientEnd: '#34C759',
      icon: 'assets/images/folder-lab-management.svg'
    },
    { 
      key: 'accounting',
      label: 'Accounting', 
      path: '/dashboard/accounting',
      color: '#FFCC00', // Orange/yellow
      gradientStart: '#FFE066',
      gradientEnd: '#FFCC00',
      icon: 'assets/images/folder-accounting.svg'
    },
    { 
      key: 'clinicManagement',
      label: 'Clinic Management', 
      path: '/dashboard/clinic-management',
      color: '#907CE4', // Purple
      gradientStart: '#B8A5F0',
      gradientEnd: '#907CE4',
      icon: 'assets/images/folder-clinic-management.svg'
    }
  ];

  // Bottom row folders (2 folders, centered)
  bottomRowFolders = [
    { 
      key: 'inventory',
      label: 'Inventory', 
      path: '/dashboard/inventory',
      color: '#FFCC00', // Yellow
      gradientStart: '#FFE066',
      gradientEnd: '#FFCC00',
      icon: 'assets/images/folder-inventory.svg'
    },
    { 
      key: 'settings',
      label: 'Setting', 
      path: '/dashboard/settings',
      color: '#0088FF', // Dark blue
      gradientStart: '#4DA3FF',
      gradientEnd: '#0088FF',
      icon: 'assets/images/folder-settings.svg'
    }
  ];

  constructor(public translationService: TranslationService) {
    this.translations = this.translationService.getTranslations();
    this.currentLanguage = this.translationService.getCurrentLanguageValue();
  }

  ngOnInit() {
    this.translationSub = this.translationService.getCurrentLanguage().subscribe((lang: 'en' | 'ar') => {
      this.currentLanguage = lang;
      this.translations = this.translationService.getTranslations();
    });
  }

  ngOnDestroy() {
    this.translationSub?.unsubscribe();
  }
}
