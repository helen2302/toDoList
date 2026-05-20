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

  taskArray: any[] = [];
  filterType: string = 'All';
  timeError: string = '';

  constructor() {
    this.loadTasks();
  }

  onSubmit(form: NgForm) {
    const data = form.value;

    if (!this.isValidTime(data.startTime, data.endTime)) {
      this.timeError = 'End time must be after start time';
      return;
    }

    this.timeError = '';

    this.taskArray.push({
      taskName: data.newTask,
      startTime: data.startTime,
      endTime: data.endTime,
      isCompleted: false,
      isReadOnly: true,
    });

    this.sortTasks();
    this.updateCount();
    this.saveTasks();

    form.resetForm();
  }

  isValidTime(start: string, end: string): boolean {
    if (!start || !end) return true;

    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);

    return (eh * 60 + em) > (sh * 60 + sm);
  }

  onCheck(task: any) {
    task.isCompleted = !task.isCompleted;
    this.sortTasks();
    this.saveTasks();
  }

  onEdit(task: any) {
    task.isReadOnly = false;
  }

  onSave(task: any) {
    task.isReadOnly = true;
    this.sortTasks();
    this.saveTasks();
  }

  onDelete(task: any) {
    this.taskArray = this.taskArray.filter(t => t !== task);
    this.updateCount();
    this.saveTasks();
  }

  updateCount() {
    this.count.set(this.taskArray.length);
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.taskArray));
  }

  loadTasks() {
    const data = localStorage.getItem('tasks');

    if (data) {
      this.taskArray = JSON.parse(data);
      this.sortTasks();
      this.updateCount();
    }
  }

  setFilter(type: string) {
    this.filterType = type;
  }

  get filteredTasks() {
    if (this.filterType === 'Completed') {
      return this.taskArray.filter(t => t.isCompleted);
    }

    if (this.filterType === 'Active') {
      return this.taskArray.filter(t => !t.isCompleted);
    }

    return this.taskArray;
  }

  sortTasks() {
    this.taskArray.sort((a, b) => {
      if (a.isCompleted !== b.isCompleted) {
        return Number(a.isCompleted) - Number(b.isCompleted);
      }

      const toMin = (t: string) => {
        const [h, m] = t.split(':').map(Number);
        return h * 60 + m;
      };

      return toMin(a.startTime) - toMin(b.startTime);
    });
  }
}