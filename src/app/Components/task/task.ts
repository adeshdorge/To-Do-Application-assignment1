import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, FormsModule } from '@angular/forms';
import { TaskService } from '../service/task-service';

interface TaskModel {
  id: number;
  assignedTo: string;
  status: string;
  dueDate: string;
  priority: string;
  comments: string;
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './task.html',
  styleUrls: ['./task.css']
})
export class Task {
  showModal = false;
  showDeleteModal = false;
  isEdit = false;

  tasks: TaskModel[] = [];
  filteredTasks: TaskModel[] = [];
  paginatedTasks: TaskModel[] = [];

  searchText = '';

  pageSize = 20;
  currentPage = 1;

  deleteTaskData: TaskModel | null = null;

  form: FormGroup;

  constructor(private fb: FormBuilder, private service: TaskService) {
    this.form = this.fb.group({
      id: 0,
      assignedTo: '',
      status: '',
      dueDate: '',
      priority: '',
      comments: ''
    });

    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.service.getTasks();
    this.filteredTasks = [...this.tasks];
    this.setPagination();
  }

  filterList() {
    const s = this.searchText.trim().toLowerCase();

    this.filteredTasks = !s
      ? this.tasks
      : this.tasks.filter(t =>
          [t.assignedTo, t.status, t.priority, t.comments, t.dueDate]
            .filter(Boolean)
            .some(v => v.toString().toLowerCase().includes(s))
        );

    this.currentPage = 1;
    this.setPagination();
  }

  setPagination() {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedTasks = this.filteredTasks.slice(start, start + this.pageSize);
  }

  changePageSize() {
    this.currentPage = 1;
    this.setPagination();
  }

  goFirst() {
    this.currentPage = 1;
    this.setPagination();
  }

  goPrev() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.setPagination();
    }
  }

  goNext() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.setPagination();
    }
  }

  goLast() {
    this.currentPage = this.totalPages;
    this.setPagination();
  }

  get totalPages() {
    return Math.ceil(this.filteredTasks.length / this.pageSize) || 1;
  }

  openModal() {
    this.isEdit = false;
    this.form.reset({
      id: Date.now(),
      assignedTo: '',
      status: '',
      dueDate: '',
      priority: '',
      description: ''
    });
    this.showModal = true;
  }

  editTask(task: TaskModel) {
    this.isEdit = true;
    this.form.setValue({ ...task });
    this.showModal = true;
  }

  submitForm() {
    const value = this.form.value;

    if (this.isEdit) {
      this.service.updateTask(value);
    } else {
      this.service.createTask(value);
    }

    this.loadTasks();
    this.showModal = false;
  }

  openDeleteModal(task: TaskModel) {
    this.deleteTaskData = task;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }

  confirmDelete() {
    if (this.deleteTaskData) {
      this.service.deleteTask(this.deleteTaskData.id);
    }
    this.loadTasks();
    this.showDeleteModal = false;
  }

  closeModal() {
    this.showModal = false;
  }
}
