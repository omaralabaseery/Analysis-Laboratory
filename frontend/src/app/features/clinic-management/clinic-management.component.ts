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
  viewMode: 'list' | 'details' = 'list';
  selectedAppointment: typeof this.appointments[number] | null = null;
  showAddAppointmentModal = false;
  showAddRequestModal = false;

  // Add Appointment Form Data
  newAppointment = {
    patientName: '',
    contactPerson: '',
    phoneNumber: '',
    id: '',
    date: '',
    time: '',
    category: 'Company',
    reason: ''
  };

  // Add Request Form Data
  newRequest = {
    farmName: '',
    unit: '',
    date: '',
    rearingType: '',
    quantity: '',
    birdType: '',
    age: '',
    analysis: '',
    sampleNumber: '',
    numberOfBatches: '',
    numberOfCycles: '',
    category: 'Company',
    mortalitySequence: '',
    productionSequence: '',
    lighting: '',
    medications: '',
    complaint: '',
    diagnosis: '',
    sensitivityTestResult: '',
    treatment: ''
  };

  // Dropdown options
  patientNames = ['Green Valley Farm', 'Blue Sky Farm', 'Sunset Ranch', 'Mountain View Farm'];
  farmNames = ['Green Valley Farm', 'Blue Sky Farm', 'Sunset Ranch', 'Mountain View Farm'];
  rearingTypes = ['Broiler', 'Layer', 'Breeder'];
  birdTypes = ['Chicken', 'Duck', 'Turkey'];
  analyses = ['Blood Test', 'Fecal Test', 'Swab Test'];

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

  // Extended appointment details data
  getAppointmentDetails(appointmentId: string) {
    // In a real app, this would fetch from a service
    // For now, return mock data based on appointment
    return {
      date: '2024-11-09',
      time: '09:00 AM',
      veterinarian: 'Dr. Karim El Suweldy',
      duration: '1 hour',
      reason: 'Vaccination Schedule Review',
      notes: 'Annual vaccination schedule review and planning. Discuss biosecurity measures and flock health status.',
      flockSize: '5,000 birds',
      flockAge: '12 weeks',
      previousVisit: '2024-08-15',
      farmName: 'Green Valley Farm',
      farmAddress: '123 Farm Road, Giza, Egypt',
      contactPerson: 'Ahmed Hassan',
      phoneNumber: '+20 123 456 7890',
      emailAddress: 'ahmed@greenvalley.com'
    };
  }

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
    this.showAddRequestModal = true;
  }

  closeAddRequestModal() {
    this.showAddRequestModal = false;
    this.resetNewRequestForm();
  }

  resetNewRequestForm() {
    this.newRequest = {
      farmName: '',
      unit: '',
      date: '',
      rearingType: '',
      quantity: '',
      birdType: '',
      age: '',
      analysis: '',
      sampleNumber: '',
      numberOfBatches: '',
      numberOfCycles: '',
      category: 'Company',
      mortalitySequence: '',
      productionSequence: '',
      lighting: '',
      medications: '',
      complaint: '',
      diagnosis: '',
      sensitivityTestResult: '',
      treatment: ''
    };
  }

  submitAddRequest() {
    // TODO: Add logic to save the new request
    console.log('New request:', this.newRequest);
    this.closeAddRequestModal();
  }

  onExportPdf() {
    // TODO: Implement PDF export
    console.log('Export PDF clicked');
  }

  onAddAppointment() {
    this.showAddAppointmentModal = true;
  }

  closeAddAppointmentModal() {
    this.showAddAppointmentModal = false;
    this.resetNewAppointmentForm();
  }

  resetNewAppointmentForm() {
    this.newAppointment = {
      patientName: '',
      contactPerson: '',
      phoneNumber: '',
      id: '',
      date: '',
      time: '',
      category: 'Company',
      reason: ''
    };
  }

  submitAddAppointment() {
    // TODO: Add logic to save the new appointment
    console.log('New appointment:', this.newAppointment);
    this.closeAddAppointmentModal();
  }

  onView(appointment: any) {
    this.openAppointmentDetails(appointment);
  }

  openAppointmentDetails(appointment: typeof this.appointments[number]) {
    this.selectedAppointment = appointment;
    this.viewMode = 'details';
  }

  backToList() {
    this.viewMode = 'list';
    this.selectedAppointment = null;
  }

  handleBack() {
    if (this.viewMode === 'details') {
      this.backToList();
      return;
    }
    this.goBack();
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

  incrementQuantity() {
    const currentValue = parseInt(this.newRequest.quantity as string) || 0;
    this.newRequest.quantity = (currentValue + 1).toString();
  }

  decrementQuantity() {
    const currentValue = parseInt(this.newRequest.quantity as string) || 0;
    this.newRequest.quantity = Math.max(0, currentValue - 1).toString();
  }
}

