import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lab-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './lab-management.component.html',
  styleUrl: './lab-management.component.scss'
})
export class LabManagementComponent {
  searchQuery = '';
  filterValue = 'All';
  currentPage = 1;
  itemsPerPage = 4;
  totalItems = 40;

  summaryCards = [
    { 
      label: 'Total Samples', 
      value: 12, 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'calendar', 
      color: 'blue',
      iconBg: '#0088ff'
    },
    { 
      label: 'Pending Samples', 
      value: 12, 
      change: '-5%', 
      changeColor: 'red',
      icon: 'clock', 
      color: 'orange',
      iconBg: '#ff8d28'
    },
    { 
      label: 'In Progress', 
      value: 12, 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'alert', 
      color: 'purple',
      iconBg: '#cb30e0'
    },
    { 
      label: 'Today', 
      value: 12, 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'alert', 
      color: 'green',
      iconBg: '#34c759'
    }
  ];

  samples = [
    { 
      id: 'S-2024-001', 
      farmName: 'Green Valley Farm', 
      sampleType: 'Blood Sample', 
      testType: 'Avian Influenza', 
      priority: 'High',
      priorityColor: 'red',
      status: 'Complete',
      statusColor: 'green',
      technician: 'Dr. Ammani',
      dateReceived: 'Sep 20, 2024',
      avatarBg: '#0088ff',
      avatarText: 'GV'
    },
    { 
      id: 'S-2024-002', 
      farmName: 'Green Valley Farm', 
      sampleType: 'Feces Sample', 
      testType: 'Newcastle Disease', 
      priority: 'Medium',
      priorityColor: 'yellow',
      status: 'In Progress',
      statusColor: 'blue',
      technician: 'Dr. Sara',
      dateReceived: 'Sep 20, 2024',
      avatarBg: '#34c759',
      avatarText: 'GV'
    },
    { 
      id: 'S-2024-003', 
      farmName: 'Green Valley Farm', 
      sampleType: 'Swab Sample', 
      testType: 'Salmonella Test', 
      priority: 'Low',
      priorityColor: 'grey',
      status: 'Pending',
      statusColor: 'orange',
      technician: 'Dr. Mohamed',
      dateReceived: 'Sep 20, 2024',
      avatarBg: '#cb30e0',
      avatarText: 'GV'
    },
    { 
      id: 'S-2024-004', 
      farmName: 'Green Valley Farm', 
      sampleType: 'Fecal Sample', 
      testType: 'Mycoplasma Test', 
      priority: 'Low',
      priorityColor: 'yellow',
      status: 'In Progress',
      statusColor: 'blue',
      technician: 'Dr. Rym',
      dateReceived: 'Sep 20, 2024',
      avatarBg: '#ff8d28',
      avatarText: 'GV'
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

  onAddSample() {
    console.log('Add Sample clicked');
  }

  onView(sample: any) {
    console.log('View:', sample);
  }

  onEdit(sample: any) {
    console.log('Edit:', sample);
  }

  onDelete(sample: any) {
    console.log('Delete:', sample);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  getStatusBadgeClass(status: string): string {
    switch(status) {
      case 'Complete':
        return 'status-update';
      case 'In Progress':
        return 'status-today';
      case 'Pending':
        return 'status-past';
      default:
        return '';
    }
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
}
