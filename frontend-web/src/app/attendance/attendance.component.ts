import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-attendance',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="attendance-container">
      <h2>📝 Attendance Management</h2>
      <p>Track student and teacher attendance records</p>
      
      <div class="attendance-content">
        <p>Attendance management module coming soon...</p>
      </div>
    </div>
  `,
    styles: [`
    .attendance-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .attendance-container h2 {
      color: #333;
      margin-bottom: 0.5rem;
    }
    
    .attendance-container p {
      color: #666;
      margin-bottom: 2rem;
    }
    
    .attendance-content {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
  `]
})
export class AttendanceComponent {
    constructor() { }
} 