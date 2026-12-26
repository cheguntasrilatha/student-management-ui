import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';
import { StudentDetails } from './components/student-details/student-details';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'students', component: StudentList },
  { path: 'students/new', component: StudentForm },
  { path: 'students/:id/edit', component: StudentForm },
  { path: 'students/:id', component: StudentDetails },
  { path: '**', redirectTo: '' }
];
