import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent {
  searchQuery = '';
  filterValue = 'All';
  currentPage = 1;
  itemsPerPage = 4;
  totalReports = 48;
  activeTab = 'Overview';
  
  summaryCards = [
    { 
      label: 'Total Revenue', 
      value: 'EGP 141,250', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'revenue', 
      iconBg: '#0088ff'
    },
    { 
      label: 'Total Samples', 
      value: '178', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'samples', 
      iconBg: '#ff8d28'
    },
    { 
      label: 'Total Appointments', 
      value: '178', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'appointments', 
      iconBg: '#cb30e0'
    },
    { 
      label: 'Net Profit', 
      value: 'EGP 141,250', 
      change: '+15.3%', 
      changeColor: 'green',
      icon: 'profit', 
      iconBg: '#34c759'
    }
  ];

  reportCategories = [
    {
      name: 'Inventory Reports',
      description: 'Comprehensive laboratory analysis reports',
      count: 24,
      color: 'blue',
      icon: 'assets/images/totalsimple.svg'
    },
    {
      name: 'Clinic Reports',
      description: 'Comprehensive laboratory analysis reports',
      count: 24,
      color: 'orange',
      icon: 'assets/images/totalapp.svg'
    },
    {
      name: 'Financial Reports',
      description: 'Comprehensive laboratory analysis reports',
      count: 24,
      color: 'green',
      icon: 'assets/images/mdi_dollar.svg'
    },
    {
      name: 'Laboratory Reports',
      description: 'Comprehensive laboratory analysis reports',
      count: 24,
      color: 'purple',
      icon: 'assets/images/entypo_lab-flask.svg'
    }
  ];

  chartTabs = ['Overview', 'Samples', 'Top Client', 'Incoming', 'Tests', 'Outcoming'];

  monthlyOrdersData = [
    { month: 'Jan', value: 20 },
    { month: 'Feb', value: 35 },
    { month: 'Mar', value: 45 },
    { month: 'Apr', value: 60 },
    { month: 'May', value: 75 },
    { month: 'Jun', value: 90 }
  ];

  orderStatusData = [
    { label: 'Completed', percentage: 46, color: '#34c759' },
    { label: 'Pending', percentage: 20, color: '#ff8d28' },
    { label: 'Processing', percentage: 26, color: '#0088ff' },
    { label: 'Cancelled', percentage: 9, color: '#ff383c' }
  ];

  recentReports = [
    {
      title: 'Monthly Lab Report - October 2024',
      type: 'Laboratory',
      date: '2024-11-01',
      size: '2.4 MB',
      status: 'Completed'
    },
    {
      title: 'Monthly Lab Report - October 2024',
      type: 'Financial',
      date: '2024-11-01',
      size: '2.4 MB',
      status: 'Completed'
    },
    {
      title: 'Monthly Lab Report - October 2024',
      type: 'Inventory',
      date: '2024-11-01',
      size: '2.4 MB',
      status: 'Pending'
    },
    {
      title: 'Monthly Lab Report - October 2024',
      type: 'Clinic',
      date: '2024-11-01',
      size: '2.4 MB',
      status: 'Processing'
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

  onAddReport() {
    console.log('Add report clicked');
  }

  onDownload(report: any) {
    console.log('Download:', report);
  }

  onPrint(report: any) {
    console.log('Print:', report);
  }

  onDelete(report: any) {
    console.log('Delete:', report);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= Math.ceil(this.totalReports / this.itemsPerPage)) {
      this.currentPage = page;
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  openAddReportModal() {
    console.log('Add report modal');
  }

  getStatusBadgeClass(status: string): string {
    switch(status) {
      case 'Completed':
        return 'status-update';
      case 'Processing':
        return 'status-today';
      case 'Pending':
        return 'status-past';
      default:
        return '';
    }
  }
}
