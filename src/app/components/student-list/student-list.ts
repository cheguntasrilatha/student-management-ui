import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  protected readonly service = inject(StudentService);
  protected readonly searchTerm = signal('');
  protected readonly filteredStudents = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.service.students().filter(s =>
      s.fullName.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term) ||
      String(s.id).includes(term)
    );
  });

  protected updateSearch(value: string): void { this.searchTerm.set(value); }
  protected deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) this.service.delete(id);
  }
}
