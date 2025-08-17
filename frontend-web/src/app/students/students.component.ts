import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-students',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="students-container">
      <h2>👥 Student Management</h2>
      <p>Manage student records, enrollment, and academic information</p>
      
      <div class="students-content">
        <p>Student management module coming soon...</p>
      </div>
    </div>
  `,
    styles: [`
    .students-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .students-container h2 {
      color: #333;
      margin-bottom: 0.5rem;
    }
    
    .students-container p {
      color: #666;
      margin-bottom: 2rem;
    }
    
    .students-content {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
  `]
})
export class StudentsComponent {
    constructor() { }
} 