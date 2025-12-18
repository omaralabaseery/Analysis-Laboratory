import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-dashboard-shell',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.scss'
})
export class DashboardShellComponent {
  menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/dashboard/account-management', label: 'Account Management', icon: '👥' },
    { path: '/dashboard/reports', label: 'Reports', icon: '📈' },
    { path: '/dashboard/inventory', label: 'Inventory', icon: '📦' },
    { path: '/dashboard/clinic-management', label: 'Clinic Management', icon: '🏥' },
    { path: '/dashboard/lab-management', label: 'Lab Management', icon: '🔬' },
    { path: '/dashboard/tracing', label: 'Tracing', icon: '🔍' },
    { path: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
    { path: '/dashboard/notifications', label: 'Notifications', icon: '🔔' },
    { path: '/dashboard/dr-review', label: 'Dr Review', icon: '👨‍⚕️' }
  ];

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('isAuthenticated');
    this.router.navigate(['/login']);
  }
}

