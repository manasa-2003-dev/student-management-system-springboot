
import {
  Component,
  OnInit,
  ViewChild,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { StudentForm } from '../student-form/student-form';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [StudentForm, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  allStudents: Student[] = [];
  searchText: string = '';

  @ViewChild(StudentForm) studentForm!: StudentForm;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.allStudents = data;
        this.students = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });
  }

  searchStudents(): void {
    const search = this.searchText.toLowerCase().trim();

    if (search === '') {
      this.students = this.allStudents;
    } else {
      this.students = this.allStudents.filter(student =>
        student.fullName.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search)
      );
    }
  }

  get totalStudents(): number {
    return this.allStudents.length;
  }

  get totalCourses(): number {
    return new Set(
      this.allStudents.map(student => student.course)
    ).size;
  }

  get averageAge(): number {
    if (this.allStudents.length === 0) {
      return 0;
    }

    const totalAge = this.allStudents.reduce(
      (sum, student) => sum + student.age, 0
    );

    return Math.round(totalAge / this.allStudents.length);
  }

  editStudent(student: Student): void {
    this.studentForm.editStudent(student);
  }

  deleteStudent(id: number | null): void {

    if (id === null) {
      return;
    }

    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error deleting student:', error);
        }
      });
    }
  }
}
