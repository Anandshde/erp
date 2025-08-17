import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'students',
        loadComponent: () => import('./students/students.component').then(m => m.StudentsComponent)
    },
    {
        path: 'teachers',
        loadComponent: () => import('./teachers/teachers.component').then(m => m.TeachersComponent)
    },
    {
        path: 'attendance',
        loadComponent: () => import('./attendance/attendance.component').then(m => m.AttendanceComponent)
    },
    {
        path: '**',
        redirectTo: '/dashboard'
    }
]; 