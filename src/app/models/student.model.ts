export type StudentStatus = 'Active' | 'Inactive';

export interface Student {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  year: number;
  enrollmentDate: string;
  status: StudentStatus;
}
