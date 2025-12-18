import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-clinic-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './clinic-management.component.html',
  styleUrl: './clinic-management.component.scss'
})
export class ClinicManagementComponent {
  searchQuery = '';
  filterValue = 'All';
  currentPage = 1;
  itemsPerPage = 4;
  totalItems = 48;

  summaryCards = [
    { 
      label: 'Total Appointments', 
      value: 178, 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'calendar', 
      color: 'blue',
      iconBg: '#0088ff'
    },
    { 
      label: 'Upcoming', 
      value: 12, 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'clock', 
      color: 'purple',
      iconBg: '#cb30e0'
    },
    { 
      label: 'Today', 
      value: 20, 
      change: '-21%', 
      changeColor: 'red',
      icon: 'alert', 
      color: 'red',
      iconBg: '#ff383c'
    },
    { 
      label: 'Cancelled', 
      value: 3, 
      change: '-21%', 
      changeColor: 'red',
      icon: 'alert', 
      color: 'red',
      iconBg: '#ff383c'
    }
  ];

  appointments = [
    { 
      id: 'A-2024-001', 
      patientName: 'Green Valley Farm', 
      contactName: 'Ahmed Hassan', 
      contact: '+20 123 456 7890', 
      date: 'Sep 22, 2025', 
      time: '09:00 AM', 
      reason: 'Vaccination Schedule', 
      status: 'Update',
      statusColor: 'green',
      avatarColor: 'blue',
      avatarBg: '#0088ff',
      avatarText: 'GD'
    },
    { 
      id: 'A-2024-002', 
      patientName: 'Green Valley Farm', 
      contactName: 'Ahmed Hassan', 
      contact: '+20 123 456 7890', 
      date: 'Sep 22, 2025', 
      time: '09:00 AM', 
      reason: 'Vaccination Schedule', 
      status: 'Today',
      statusColor: 'blue',
      avatarColor: 'green',
      avatarBg: '#34c759',
      avatarText: 'GD'
    },
    { 
      id: 'A-2024-003', 
      patientName: 'Green Valley Farm', 
      contactName: 'Ahmed Hassan', 
      contact: '+20 123 456 7890', 
      date: 'Sep 22, 2025', 
      time: '09:00 AM', 
      reason: 'Vaccination Schedule', 
      status: 'Past',
      statusColor: 'gray',
      avatarColor: 'purple',
      avatarBg: '#cb30e0',
      avatarText: 'GD'
    },
    { 
      id: 'A-2024-004', 
      patientName: 'Green Valley Farm', 
      contactName: 'Ahmed Hassan', 
      contact: '+20 123 456 7890', 
      date: 'Sep 22, 2025', 
      time: '09:00 AM', 
      reason: 'Vaccination Schedule', 
      status: 'Today',
      statusColor: 'blue',
      avatarColor: 'orange',
      avatarBg: '#ff8d28',
      avatarText: 'GD'
    }
  ];

  constructor(private router: Router) {}

  onSearch() {
    // TODO: Implement search functionality
    console.log('Search:', this.searchQuery);
  }

  onFilterChange() {
    // TODO: Implement filter functionality
    console.log('Filter:', this.filterValue);
  }

  onExport() {
    // TODO: Implement export functionality
    console.log('Export clicked');
  }

  onAddRequest() {
    // TODO: Implement add request functionality
    console.log('Add Request clicked');
  }

  onExportPdf() {
    // TODO: Implement PDF export
    console.log('Export PDF clicked');
  }

  onAddAppointment() {
    // TODO: Implement add appointment functionality
    console.log('Add Appointment clicked');
  }

  onView(appointment: any) {
    // TODO: Implement view functionality
    console.log('View:', appointment);
  }

  onEdit(appointment: any) {
    // TODO: Implement edit functionality
    console.log('Edit:', appointment);
  }

  onDelete(appointment: any) {
    // TODO: Implement delete functionality
    console.log('Delete:', appointment);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  goToPage(page: number) {
    this.currentPage = page;
    // TODO: Implement pagination
  }

  getStatusBadgeClass(status: string): string {
    switch(status) {
      case 'Update':
        return 'status-update';
      case 'Today':
        return 'status-today';
      case 'Past':
        return 'status-past';
      default:
        return '';
    }
  }
}

