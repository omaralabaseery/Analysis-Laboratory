import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lab-management',
  imports: [CommonModule],
  templateUrl: './lab-management.component.html',
  styleUrl: './lab-management.component.scss'
})
export class LabManagementComponent {
  title = 'Lab Management';
}

