import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-teachers',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="teachers-container">
      <h2>👨‍🏫 Teacher Management</h2>
      <p>Manage teacher records, assignments, and schedules</p>
      
      <div class="teachers-content">
        <p>Teacher management module coming soon...</p>
      </div>
    </div>
  `,
    styles: [`
    .teachers-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .teachers-container h2 {
      color: #333;
      margin-bottom: 0.5rem;
    }
    
    .teachers-container p {
      color: #666;
      margin-bottom: 2rem;
    }
    
    .teachers-content {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
  `]
})
export class TeachersComponent {
    constructor() { }
} 