import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ObjectService, ApiObject } from '../services/object.service';

@Component({
  selector: 'app-api-test',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './api-test.component.html',
  styleUrls: ['./api-test.component.scss']
})
export class ApiTestComponent implements OnInit {
  objects: ApiObject[] = [];
  loading: boolean = true;
  error: string | null = null;
  
  // Для формы добавления
  newObject = {
    name: '',
    year: null as number | null,
    price: null as number | null,
    color: ''
  };
  
  submitting: boolean = false;
  deleteInProgress: string | null = null;
  successMessage: string | null = null;

  constructor(private objectService: ObjectService) {}

  ngOnInit() {
    this.loadObjects();
  }

  // Загрузка объектов с сервера
  loadObjects() {
    this.loading = true;
    this.error = null;
    this.objectService.getObjects().subscribe({
      next: (data) => {
        this.objects = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Ошибка загрузки данных: ' + err.message;
        this.loading = false;
        console.error(err);
      }
    });
  }

  // Добавление нового объекта
  addObject() {
    if (!this.newObject.name.trim()) {
      this.error = 'Введите название объекта';
      return;
    }

    this.submitting = true;
    this.error = null;

    const objectData: { name: string; data: any } = {
      name: this.newObject.name,
      data: {}
    };

    if (this.newObject.year) {
      objectData.data.year = this.newObject.year;
    }
    if (this.newObject.price) {
      objectData.data.price = this.newObject.price;
    }
    if (this.newObject.color) {
      objectData.data.color = this.newObject.color;
    }

    this.objectService.addObject(objectData).subscribe({
      next: () => {
        this.successMessage = 'Объект успешно добавлен!';
        this.newObject = { name: '', year: null, price: null, color: '' };
        this.loadObjects(); // Перезагружаем список
        this.submitting = false;
        setTimeout(() => {
          this.successMessage = null;
        }, 3000);
      },
      error: (err) => {
        this.error = 'Ошибка добавления: ' + err.message;
        this.submitting = false;
        console.error(err);
      }
    });
  }

  // Удаление объекта
  deleteObject(id: string) {
    if (confirm('Вы уверены, что хотите удалить этот объект?')) {
      this.deleteInProgress = id;
      this.objectService.deleteObject(id).subscribe({
        next: () => {
          this.successMessage = 'Объект успешно удалён!';
          this.loadObjects();
          this.deleteInProgress = null;
          setTimeout(() => {
            this.successMessage = null;
          }, 3000);
        },
        error: (err) => {
          this.error = 'Ошибка удаления: ' + err.message;
          this.deleteInProgress = null;
          console.error(err);
        }
      });
    }
  }
}