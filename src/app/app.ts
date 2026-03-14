import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Import standalone components
import { HeaderComponent } from './components/header/header.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { LoginComponent } from './components/login/login.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HeaderComponent,
    StudentFormComponent,
    StudentListComponent,
    LoginComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']  // Fixed from styleUrl -> styleUrls
})
export class AppComponent {

  students: any[] = []

  // Add student from template-driven form
  addStudent(student: any) {
    this.students.push(student)
  }

  // Delete student from list
  deleteStudent(index: number) {
    this.students.splice(index, 1)
  }
}
