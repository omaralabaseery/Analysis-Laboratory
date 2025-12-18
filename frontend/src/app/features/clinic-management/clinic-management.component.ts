import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clinic-management',
  imports: [CommonModule],
  templateUrl: './clinic-management.component.html',
  styleUrl: './clinic-management.component.scss'
})
export class ClinicManagementComponent {
  title = 'Clinic Management';
}

