import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  getTasks() {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  }

  saveTasks(tasks: any[]) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  createTask(task: any) {
    const tasks = this.getTasks();
    tasks.push(task);
    this.saveTasks(tasks);
  }

  updateTask(updated: any) {
    const tasks = this.getTasks().map((t: { id: any; }) => t.id === updated.id ? updated : t);
    this.saveTasks(tasks);
  }

  deleteTask(id: number) {
    const tasks = this.getTasks().filter((t: { id: number; }) => t.id !== id);
    this.saveTasks(tasks);
  }
}
