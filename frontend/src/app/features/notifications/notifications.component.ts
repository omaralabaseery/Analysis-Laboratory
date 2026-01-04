import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule, FormsModule],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent {
  searchQuery = '';
  activeFilter: 'all' | 'unread' | 'read' = 'all';
  unreadCount = 1;

  notifications = [
    {
      id: 1,
      title: 'Request Pending',
      body: 'It went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal',
      time: 'Just Now',
      date: 'Nov 24, 09:51 Pm',
      read: false
    },
    {
      id: 2,
      title: 'Request Pending',
      body: 'It went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal',
      time: 'Just Now',
      date: 'Nov 24, 09:51 Pm',
      read: true
    },
    {
      id: 3,
      title: 'Request Pending',
      body: 'It went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal',
      time: 'Just Now',
      date: 'Nov 24, 09:51 Pm',
      read: true
    },
    {
      id: 4,
      title: 'Request Pending',
      body: 'It went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal it went great and we finally closed the deal',
      time: 'Just Now',
      date: 'Nov 24, 09:51 Pm',
      read: true
    }
  ];

  constructor(private router: Router) {}

  get filteredNotifications() {
    if (this.activeFilter === 'all') {
      return this.notifications;
    } else if (this.activeFilter === 'unread') {
      return this.notifications.filter(n => !n.read);
    } else {
      return this.notifications.filter(n => n.read);
    }
  }

  get allCount() {
    return this.notifications.length;
  }

  get unreadCountFilter() {
    return this.notifications.filter(n => !n.read).length;
  }

  get readCount() {
    return this.notifications.filter(n => n.read).length;
  }

  onSearch() {
    console.log('Search:', this.searchQuery);
  }

  setFilter(filter: 'all' | 'unread' | 'read') {
    this.activeFilter = filter;
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.unreadCount = 0;
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
