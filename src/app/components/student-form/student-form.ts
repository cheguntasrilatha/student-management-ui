import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Student, StudentStatus } from '../../models/student.model';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(StudentService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly id = Number(this.route.snapshot.paramMap.get('id'));
  protected readonly editing = this.route.snapshot.paramMap.has('id');
  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    department: ['CSE', Validators.required],
    year: [1, [Validators.required, Validators.min(1), Validators.max(4)]],
    enrollmentDate: [new Date().toISOString().slice(0, 10), Validators.required],
    status: ['Active' as StudentStatus, Validators.required]
  });

  constructor() {
    if (this.editing) {
      const student = this.service.getById(this.id);
      if (student) this.form.patchValue(student);
      else this.router.navigate(['/students']);
    }
  }

  protected save(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const value = this.form.getRawValue();
    if (this.editing) {
      const updated: Student = { ...value, id: this.id };
      this.service.update(updated);
    } else {
      this.service.add(value);
    }
    this.router.navigate(['/students']);
  }
}
