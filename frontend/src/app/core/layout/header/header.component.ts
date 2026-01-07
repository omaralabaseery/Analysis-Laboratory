import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LogoComponent } from '../../../shared/components/logo/logo.component';
import { TranslationService } from '../../../shared/services/translation.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, LogoComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() showText: boolean = false; // Show text next to logo (for dashboard)
  @Input() showLogout: boolean = false; // Show logout button (for dashboard)
  
  constructor(
    public translationService: TranslationService,
    private router: Router
  ) {}
  
  onLanguageClick() {
    this.translationService.toggleLanguage();
  }
  
  onLogoutClick() {
    localStorage.removeItem('isAuthenticated');
    this.router.navigate(['/login']);
  }
}


