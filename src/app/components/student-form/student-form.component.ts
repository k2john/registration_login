import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-student-form',
  standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl:'./student-form.component.html'
})
export class StudentFormComponent {

  @Output() studentAdded = new EventEmitter<any>()

  student = {
    name: '',
    email: '',
    course: ''
  }

  notification = ''
  type = ''

  submitForm(form:any) {

    if (!form.valid) {
      this.notification = "⚠️ Please complete the form correctly"
      this.type = "error"
      return
    }

    // Add registration date
    const newStudent = {
      ...this.student,
      registrationDate: new Date()  // Current date & time
    }

    this.studentAdded.emit(newStudent)

    this.notification = "✅ Student Registered Successfully!"
    this.type = "success"

    // Reset form
    this.student = { name: '', email: '', course: '' }
    form.resetForm()
  }

}
