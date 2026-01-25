import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './account-management.component.html',
  styleUrl: './account-management.component.scss'
})
export class AccountManagementComponent {
  searchQuery = '';
  filterValue = 'All Category';
  currentPage = 1;
  itemsPerPage = 5;
  totalItems = 100;
  Math = Math;

  summaryCards = [
    { 
      label: 'Total Revenue', 
      value: 'EGP 125,400', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'revenue', 
      iconBg: '#0088ff'
    },
    { 
      label: 'Total Expenses', 
      value: 'EGP 48,200', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'pending', 
      iconBg: '#ff383c'
    },
    { 
      label: 'Pending Payments', 
      value: 'EGP 12,500', 
      change: '5 invoices', 
      changeColor: 'green',
      icon: 'expenses', 
      iconBg: '#cb30e0'
    },
    { 
      label: 'Net Profit', 
      value: 'EGP 77,200', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'profit', 
      iconBg: '#34c759'
    }
  ];

  transactions = [
    { 
      id: 'H000103', 
      date: 'Sep 16, 2025', 
      description: 'Lab Test - Green Valley Farm', 
      category: 'Person',
      type: 'Normal',
      amount: 'EGP 2500'
    },
    { 
      id: 'H000104', 
      date: 'Sep 16, 2025', 
      description: 'Equipment Purchase', 
      category: 'Company',
      type: 'Urgent',
      amount: 'EGP 2500'
    },
    { 
      id: 'H000105', 
      date: 'Sep 16, 2025', 
      description: 'Consultation Fee - Sunrise Poultry', 
      category: 'Person',
      type: 'Routine',
      amount: 'EGP 2500'
    },
    { 
      id: 'H000106', 
      date: 'Sep 16, 2025', 
      description: 'Multiple Sample Tests - Blue Sky Farm', 
      category: 'Company',
      type: 'Normal',
      amount: 'EGP 2500'
    },
    { 
      id: 'H000107', 
      date: 'Sep 16, 2025', 
      description: 'Lab Test - Green Valley Farm', 
      category: 'Person',
      type: 'Urgent',
      amount: 'EGP 2500'
    }
  ];

  constructor(private router: Router) {}

  onSearch() {
    console.log('Search:', this.searchQuery);
  }

  onFilterChange() {
    console.log('Filter:', this.filterValue);
  }

  onExport() {
    console.log('Export clicked');
  }

  onAddTransaction() {
    console.log('Add Transaction clicked');
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  get totalPages() {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  getTypeBadgeClass(type: string): string {
    switch(type) {
      case 'Normal':
        return 'type-normal';
      case 'Urgent':
        return 'type-urgent';
      case 'Routine':
        return 'type-routine';
      default:
        return '';
    }
  }

  handleBack() {
    this.router.navigate(['/dashboard']);
  }
}
