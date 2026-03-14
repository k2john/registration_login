import { Component,Input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-student-list',
  standalone:true,
  imports:[CommonModule],
  templateUrl:'./student-list.component.html'
})
export class StudentListComponent{

  @Input() students:any[] = []

  @Output() deleteStudent = new EventEmitter<number>()

  remove(index:number){
    this.deleteStudent.emit(index)
  }

}
