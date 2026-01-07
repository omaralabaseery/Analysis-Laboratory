import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dr-review',
  imports: [CommonModule],
  templateUrl: './dr-review.component.html',
  styleUrl: './dr-review.component.scss'
})
export class DrReviewComponent {
  sampleData = {
    sampleId: 'S-2024-001',
    sampleType: 'Blood Sample',
    testType: 'Avian Influenza Test',
    technician: 'Dr. Ahmed Ali',
    dateReceived: '2024-11-05',
    result: 'Negative',
    notes: 'Annual vaccination schedule review and planning. Discuss biosecurity measures and flock health status.',
    recommendations: 'Continue monitoring the flock, Implement biosecurity measures. Schedule follow-up visit in 2 weeks.'
  };

  contactInfo = {
    farmName: 'Green Valley Farm',
    farmAddress: '123 Farm Road, Giza, Egypt',
    contactPerson: 'Ahmed Hassan',
    phoneNumber: '+20 123 456 7890',
    emailAddress: 'ahmed@greenvalley.com'
  };

  pendingSamples = [
    { id: 'S-2024-001' },
    { id: 'S-2024-001' },
    { id: 'S-2024-001' }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  onNeedApprove() {
    console.log('Need Approve clicked');
  }

  onPdf() {
    console.log('PDF clicked');
  }

  onCancel() {
    console.log('Cancel clicked');
  }

  onApprove() {
    console.log('Approve clicked');
  }
}
