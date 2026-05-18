
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule, CommonModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
  taskArray = [
    {
      taskName: "brush teeth",
      isCompleted: false,
      isReadOnly: true,

    },
    {
      taskName: "dishes",
      isCompleted: false,
      isReadOnly: true,

    }
  ];
  onSubmit(form: NgForm) {
    console.log(form);
    this.taskArray.push({
      taskName: form.controls['newTask'].value,
      isCompleted: false,
      isReadOnly: true
    })
  }
  onDelete(index : number) {
    console.log(index);
    this.taskArray.splice(index, 1);
  }
  onEdit(index : number) {
    console.log(index);
    this.taskArray.splice(index, 1);
  }
  onSave(index : number) {
    console.log(index);
    this.taskArray.splice(index, 1);
  }
}
