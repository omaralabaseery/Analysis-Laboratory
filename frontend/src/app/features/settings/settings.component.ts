import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  accountDetails = {
    name: 'Sarah Harper',
    email: 'sarah.harper@example.com',
    role: 'Project Manager',
    department: 'Engineering',
    employeeId: '12345'
  };

  generalSettings = {
    companyName: 'DR Karim EL-Swedy',
    language: 'English',
    dateTimeFormat: 'DD/MM/YYYY',
    theme: 'Light'
  };

  languages = ['English', 'Arabic', 'French'];
  dateFormats = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY/MM/DD'];
  themes = ['Light', 'Dark'];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  onUploadPhoto() {
    console.log('Upload photo clicked');
  }
}
