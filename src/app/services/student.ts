import { Injectable, computed, signal } from '@angular/core';
import { Student } from '../models/student.model';

const INITIAL_STUDENTS: Student[] = [
  { id: 1001, fullName: 'Rahul Sharma', email: 'rahul@example.com', phone: '9876543210', department: 'CSE', year: 3, enrollmentDate: '2024-06-12', status: 'Active' },
  { id: 1002, fullName: 'Priya Reddy', email: 'priya@example.com', phone: '9876543211', department: 'ECE', year: 2, enrollmentDate: '2025-06-10', status: 'Active' },
  { id: 1003, fullName: 'Arjun Kumar', email: 'arjun@example.com', phone: '9876543212', department: 'IT', year: 4, enrollmentDate: '2023-06-15', status: 'Inactive' }
];

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly studentState = signal<Student[]>(INITIAL_STUDENTS);
  readonly students = this.studentState.asReadonly();
  readonly totalStudents = computed(() => this.studentState().length);
  readonly activeStudents = computed(() => this.studentState().filter(s => s.status === 'Active').length);
  readonly inactiveStudents = computed(() => this.studentState().filter(s => s.status === 'Inactive').length);

  getById(id: number): Student | undefined {
    return this.studentState().find(student => student.id === id);
  }

  add(student: Omit<Student, 'id'>): void {
    const nextId = Math.max(1000, ...this.studentState().map(s => s.id)) + 1;
    this.studentState.update(current => [...current, { ...student, id: nextId }]);
  }

  update(updated: Student): void {
    this.studentState.update(current => current.map(s => s.id === updated.id ? updated : s));
  }

  delete(id: number): void {
    this.studentState.update(current => current.filter(s => s.id !== id));
  }
}
