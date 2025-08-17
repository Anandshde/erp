import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, RouterOutlet],
    template: `
    <div class="app-container">
      <header class="app-header">
        <h1>🏫 School ERP System</h1>
        <nav>
          <a routerLink="/dashboard">Dashboard</a>
          <a routerLink="/students">Students</a>
          <a routerLink="/teachers">Teachers</a>
          <a routerLink="/attendance">Attendance</a>
        </nav>
      </header>
      
      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
      
      <footer class="app-footer">
        <p>&copy; 2025 School ERP System. Built with Angular 20 & ASP.NET Core 9.</p>
      </footer>
    </div>
  `,
    styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .app-header h1 {
      margin: 0 0 1rem 0;
      font-size: 2rem;
      font-weight: 300;
    }
    
    .app-header nav {
      display: flex;
      gap: 2rem;
    }
    
    .app-header nav a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background-color 0.3s;
    }
    
    .app-header nav a:hover {
      background-color: rgba(255,255,255,0.1);
    }
    
    .app-main {
      flex: 1;
      padding: 2rem;
      background-color: #f5f5f5;
    }
    
    .app-footer {
      background-color: #333;
      color: white;
      text-align: center;
      padding: 1rem;
      margin-top: auto;
    }
  `]
})
export class AppComponent {
    title = 'school-erp-web';
} 