import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tracing',
  imports: [CommonModule],
  templateUrl: './tracing.component.html',
  styleUrl: './tracing.component.scss'
})
export class TracingComponent {
  title = 'Tracing';
}

