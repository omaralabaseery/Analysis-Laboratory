import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  stats = [
    { label: 'Total Accounts', value: '1,234', icon: '👥', color: '#3b82f6' },
    { label: 'Active Reports', value: '56', icon: '📈', color: '#10b981' },
    { label: 'Inventory Items', value: '890', icon: '📦', color: '#f59e0b' },
    { label: 'Pending Reviews', value: '12', icon: '👨‍⚕️', color: '#ef4444' }
  ];
}

