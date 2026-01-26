import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageLayoutComponent } from '../../shared/components/page-layout/page-layout.component';
import { SummaryCardComponent } from '../../shared/components/summary-card/summary-card.component';

@Component({
  selector: 'app-accounting',
  standalone: true,
  imports: [CommonModule, PageLayoutComponent, SummaryCardComponent],
  templateUrl: './accounting.component.html',
  styleUrl: './accounting.component.scss'
})
export class AccountingComponent {
  transactions = [
    {
      id: 'H001/2025',
      date: 'Sep 18, 2025',
      description: 'Lab Test - Green Valley Farm',
      category: 'Person',
      type: 'Income',
      amount: '+EGP 2,500'
    },
    {
      id: 'H002/2025',
      date: 'Sep 18, 2025',
      description: 'Equipment Purchase',
      category: 'Company',
      type: 'Expense',
      amount: '- EGP 2,500'
    },
    {
      id: 'H003/2025',
      date: 'Sep 18, 2025',
      description: 'Consultation Fee - Sunrise Poultry',
      category: 'Company',
      type: 'Income',
      amount: '+EGP 2,500'
    },
    {
      id: 'H004/2025',
      date: 'Sep 18, 2025',
      description: 'Multiple Sample Tests - Blue Sky Farm',
      category: 'Person',
      type: 'Pending',
      amount: '+EGP 2,500'
    }
  ];

  getTypeBadgeClass(type: string): string {
    switch (type.toLowerCase()) {
      case 'income':
        return 'badge-income';
      case 'expense':
        return 'badge-expense';
      case 'pending':
        return 'badge-pending';
      default:
        return '';
    }
  }

  getAmountClass(type: string): string {
    switch (type.toLowerCase()) {
      case 'income':
      case 'pending':
        return 'amount-positive';
      case 'expense':
        return 'amount-negative';
      default:
        return '';
    }
  }

  onExport(): void {
    // Handle export
  }

  onAddTransaction(): void {
    // Handle add transaction
  }
}

