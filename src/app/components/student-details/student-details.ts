import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(StudentService);
  protected readonly student = computed(() => this.service.getById(Number(this.route.snapshot.paramMap.get('id'))));
}
