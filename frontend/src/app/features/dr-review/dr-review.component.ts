import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dr-review',
  imports: [CommonModule],
  templateUrl: './dr-review.component.html',
  styleUrl: './dr-review.component.scss'
})
export class DrReviewComponent {
  title = 'Dr Review';
}

