
import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Output() studentAdded = new EventEmitter<void>();
  @Output() studentUpdated = new EventEmitter<void>();

  editingStudentId: number | null = null;

  studentForm = new FormGroup({
    fullName: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    course: new FormControl('', [
      Validators.required
    ]),

    age: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(16),
      Validators.max(60)
    ])
  });

  constructor(private studentService: StudentService) {}

  editStudent(student: Student): void {
    this.editingStudentId = student.id;

    this.studentForm.patchValue({
      fullName: student.fullName,
      email: student.email,
      course: student.course,
      age: student.age
    });
  }

  onSubmit(): void {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formValue = this.studentForm.getRawValue();

    const student: Student = {
      id: this.editingStudentId,
      fullName: formValue.fullName!,
      email: formValue.email!,
      course: formValue.course!,
      age: formValue.age!
    };

    if (this.editingStudentId !== null) {

      this.studentService.updateStudent(student).subscribe({
        next: () => {
          this.studentUpdated.emit();
          this.studentForm.reset();
          this.editingStudentId = null;
        },
        error: (error) => {
          console.error('Error updating student:', error);
        }
      });

    } else {

      this.studentService.addStudent(student).subscribe({
        next: () => {
          this.studentAdded.emit();
          this.studentForm.reset();
        },
        error: (error) => {
          console.error('Error adding student:', error);
        }
      });

    }
  }
}
