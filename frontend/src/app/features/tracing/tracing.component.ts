import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tracing',
  imports: [CommonModule, FormsModule],
  templateUrl: './tracing.component.html',
  styleUrl: './tracing.component.scss'
})
export class TracingComponent {
  searchQuery = '';
  filterValue = 'All Category';
  currentPage = 1;
  itemsPerPage = 2;

  summaryCards = [
    { 
      label: 'In Processing', 
      value: 12, 
      icon: 'clock', 
      iconBg: '#0088ff'
    },
    { 
      label: 'Today', 
      value: 14, 
      icon: 'calendar', 
      iconBg: '#cb30e0'
    },
    { 
      label: 'Completed Today', 
      value: 8, 
      icon: 'check', 
      iconBg: '#34c759'
    },
    { 
      label: 'Delayed', 
      value: 2, 
      icon: 'alert', 
      iconBg: '#ff383c'
    }
  ];

  tracingItems = [
    { 
      id: 'S-2024-001', 
      farmName: 'Green Valley Farm', 
      testType: 'Avian Influenza', 
      priority: 'Low',
      priorityColor: 'green',
      estimatedCompletion: '2 hours',
      progress: 99,
      progressLabel: 'Stock Level',
      workflowSteps: [
        { icon: 'beaker', completed: true },
        { icon: 'clock', completed: true },
        { icon: 'graph', completed: true },
        { icon: 'shield', completed: true }
      ]
    },
    { 
      id: 'S-2024-003', 
      farmName: 'Blue Sky Farm', 
      testType: 'Salmonella Test', 
      priority: 'Low',
      priorityColor: 'green',
      estimatedCompletion: '6 hours',
      progress: 25,
      progressLabel: 'Progress',
      workflowSteps: [
        { icon: 'beaker', completed: true },
        { icon: 'clock', completed: false },
        { icon: 'graph', completed: false },
        { icon: 'shield', completed: false }
      ]
    },
    { 
      id: 'S-2024-002', 
      farmName: 'Sunrise Poultry', 
      testType: 'Newcastle Disease', 
      priority: 'Medium',
      priorityColor: 'yellow',
      estimatedCompletion: '4 hours',
      progress: 50,
      progressLabel: 'Progress',
      workflowSteps: [
        { icon: 'beaker', completed: true },
        { icon: 'clock', completed: true },
        { icon: 'graph', completed: false },
        { icon: 'shield', completed: false }
      ]
    }
  ];

  constructor(private router: Router) {}

  onSearch() {
    console.log('Search:', this.searchQuery);
  }

  onFilterChange() {
    console.log('Filter:', this.filterValue);
  }

  onDetails(item: any) {
    console.log('Details:', item);
  }

  onUpdate(item: any) {
    console.log('Update:', item);
  }

  onSendToDr(item: any) {
    console.log('Send To Dr:', item);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  getPriorityBadgeClass(priority: string): string {
    switch(priority) {
      case 'High':
        return 'priority-high';
      case 'Medium':
        return 'priority-medium';
      case 'Low':
        return 'priority-low';
      default:
        return '';
    }
  }

  get paginatedItems() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.tracingItems.slice(startIndex, endIndex);
  }

  get totalPages() {
    return Math.ceil(this.tracingItems.length / this.itemsPerPage);
  }

  get pageNumbers() {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get hasNextPage() {
    return this.currentPage < this.totalPages;
  }

  get hasPreviousPage() {
    return this.currentPage > 1;
  }

  nextPage() {
    if (this.hasNextPage) {
      this.currentPage++;
    }
  }

  previousPage() {
    if (this.hasPreviousPage) {
      this.currentPage--;
    }
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}
