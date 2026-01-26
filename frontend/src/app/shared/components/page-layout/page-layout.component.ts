import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-layout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-layout.component.html',
  styleUrl: './page-layout.component.scss'
})
export class PageLayoutComponent {
  @Input() pageTitle: string = '';
  @Input() showBackButton: boolean = true;
  @Input() backRoute: string = '/dashboard';

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate([this.backRoute]);
  }

  onNotificationClick(): void {
    // Handle notification click
  }

  onLanguageClick(): void {
    // Handle language toggle
  }

  onLogoutClick(): void {
    // Handle logout
  }
}

