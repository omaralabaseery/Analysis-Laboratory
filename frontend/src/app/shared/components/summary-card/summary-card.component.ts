import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-summary-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary-card.component.html',
  styleUrl: './summary-card.component.scss'
})
export class SummaryCardComponent {
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() change?: string;
  @Input() changeColor: 'green' | 'red' | 'blue' = 'green';
  @Input() iconBg: string = '#08f';
  @Input() iconSrc?: string;
  @Input() subtitle?: string;
  @Input() iconReversed: boolean = false;
}

