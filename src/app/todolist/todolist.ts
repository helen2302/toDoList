import { CommonModule, NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule, CommonModule, NgClass],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
  count = signal<number>(0);

  // empty list instead of hardcoded data
  taskArray: any[] = [];

  // filter type
  filterType: string = 'All';

  constructor() {
    this.loadTasks();
  }

  // add task
  onSubmit(form: NgForm) {
    this.taskArray.push({
      taskName: form.controls['newTask'].value,
      isCompleted: false,
      isReadOnly: true,
    });

    this.updateCount();
    this.saveTasks();

    form.reset();
  }

  // count tasks
  updateCount() {
    this.count.set(this.taskArray.length);
  }

  // delete task
  onDelete(index: number) {
    this.taskArray.splice(index, 1);

    this.updateCount();
    this.saveTasks();
  }

  // edit mode
  onEdit(index: number) {
    this.taskArray[index].isReadOnly = false;
  }

  // save edited task
  onSave(index: number, newTaskName: string) {
    this.taskArray[index].taskName = newTaskName;
    this.taskArray[index].isReadOnly = true;

    this.saveTasks();
  }

  // complete task
  onCheck(index: number) {
    this.taskArray[index].isCompleted =
      !this.taskArray[index].isCompleted;

    this.saveTasks();
  }

  // localStorage save
  saveTasks() {
    localStorage.setItem(
      'tasks',
      JSON.stringify(this.taskArray)
    );
  }

  // localStorage load
  loadTasks() {
    const data = localStorage.getItem('tasks');

    if (data) {
      this.taskArray = JSON.parse(data);
      this.updateCount();
    }
  }

  // filter buttons
  setFilter(filter: string) {
    this.filterType = filter;
  }

  // filtered tasks
  get filteredTasks() {
    if (this.filterType === 'Completed') {
      return this.taskArray.filter(task => task.isCompleted);
    }

    if (this.filterType === 'Active') {
      return this.taskArray.filter(task => !task.isCompleted);
    }

    return this.taskArray;
  }
}