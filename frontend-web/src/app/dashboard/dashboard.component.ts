import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="dashboard-container">
      <div class="welcome-section">
        <h2>🎓 Welcome to School ERP Dashboard</h2>
        <p>Manage your school operations efficiently with our comprehensive ERP system</p>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">👥</div>
          <div class="stat-content">
            <h3>Total Students</h3>
            <p class="stat-number">1,247</p>
            <p class="stat-change positive">+12% from last month</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">👨‍🏫</div>
          <div class="stat-content">
            <h3>Total Teachers</h3>
            <p class="stat-number">89</p>
            <p class="stat-change positive">+3% from last month</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📚</div>
          <div class="stat-content">
            <h3>Active Classes</h3>
            <p class="stat-number">42</p>
            <p class="stat-change neutral">No change</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📊</div>
          <div class="stat-content">
            <h3>Attendance Rate</h3>
            <p class="stat-number">94.2%</p>
            <p class="stat-change positive">+2.1% from last month</p>
          </div>
        </div>
      </div>
      
      <div class="quick-actions">
        <h3>Quick Actions</h3>
        <div class="action-buttons">
          <button class="action-btn primary">
            <span class="btn-icon">➕</span>
            Add New Student
          </button>
          <button class="action-btn secondary">
            <span class="btn-icon">📝</span>
            Record Attendance
          </button>
          <button class="action-btn secondary">
            <span class="btn-icon">📊</span>
            Generate Report
          </button>
          <button class="action-btn secondary">
            <span class="btn-icon">⚙️</span>
            System Settings
          </button>
        </div>
      </div>
      
      <div class="recent-activity">
        <h3>Recent Activity</h3>
        <div class="activity-list">
          <div class="activity-item">
            <div class="activity-icon">👤</div>
            <div class="activity-content">
              <p><strong>New student enrolled:</strong> John Doe in Grade 10A</p>
              <small>2 hours ago</small>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-icon">📚</div>
            <div class="activity-content">
              <p><strong>Class schedule updated:</strong> Math class moved to 2:00 PM</p>
              <small>4 hours ago</small>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-icon">📊</div>
            <div class="activity-content">
              <p><strong>Monthly report generated:</strong> September 2025</p>
              <small>1 day ago</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .dashboard-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .welcome-section {
      text-align: center;
      margin-bottom: 3rem;
      padding: 2rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .welcome-section h2 {
      color: #333;
      margin-bottom: 1rem;
      font-size: 2.5rem;
    }
    
    .welcome-section p {
      color: #666;
      font-size: 1.1rem;
      margin: 0;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }
    
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: transform 0.2s;
    }
    
    .stat-card:hover {
      transform: translateY(-2px);
    }
    
    .stat-icon {
      font-size: 2.5rem;
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f8ff;
      border-radius: 50%;
    }
    
    .stat-content h3 {
      margin: 0 0 0.5rem 0;
      color: #333;
      font-size: 1rem;
    }
    
    .stat-number {
      margin: 0 0 0.25rem 0;
      font-size: 2rem;
      font-weight: bold;
      color: #2563eb;
    }
    
    .stat-change {
      margin: 0;
      font-size: 0.875rem;
    }
    
    .stat-change.positive {
      color: #059669;
    }
    
    .stat-change.negative {
      color: #dc2626;
    }
    
    .stat-change.neutral {
      color: #6b7280;
    }
    
    .quick-actions {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      margin-bottom: 3rem;
    }
    
    .quick-actions h3 {
      margin: 0 0 1.5rem 0;
      color: #333;
    }
    
    .action-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .action-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .action-btn.primary {
      background: #2563eb;
      color: white;
    }
    
    .action-btn.primary:hover {
      background: #1d4ed8;
    }
    
    .action-btn.secondary {
      background: #f3f4f6;
      color: #374151;
    }
    
    .action-btn.secondary:hover {
      background: #e5e7eb;
    }
    
    .btn-icon {
      font-size: 1.2rem;
    }
    
    .recent-activity {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .recent-activity h3 {
      margin: 0 0 1.5rem 0;
      color: #333;
    }
    
    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1rem;
      background: #f9fafb;
      border-radius: 8px;
    }
    
    .activity-icon {
      font-size: 1.5rem;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border-radius: 50%;
      flex-shrink: 0;
    }
    
    .activity-content p {
      margin: 0 0 0.25rem 0;
      color: #333;
    }
    
    .activity-content small {
      color: #6b7280;
      font-size: 0.875rem;
    }
    
    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .action-buttons {
        flex-direction: column;
      }
      
      .welcome-section h2 {
        font-size: 2rem;
      }
    }
  `]
})
export class DashboardComponent {
    constructor() { }
} 