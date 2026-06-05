import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pipes-demo.component.html',
  styleUrls: ['./pipes-demo.component.scss']
})
export class PipesDemoComponent {
  // Данные для демонстрации
  price = 1234.5;
  percent = 0.75;
  text = 'Angular Pipes are Awesome!';
  date = new Date();
  number = 1234.56789;
  longText = 'Это очень длинный текст, который нужно обрезать с помощью SlicePipe';
  
  products = [
    { name: '2D Анимация', price: 15000, discount: 0.15, date: new Date(2024, 0, 15) },
    { name: '3D Анимация', price: 25000, discount: 0.25, date: new Date(2024, 1, 20) },
    { name: 'Motion Graphics', price: 12000, discount: 0.1, date: new Date(2024, 2, 10) }
  ];
  
  searchText = '';
  
  get filteredProducts() {
    if (!this.searchText) return this.products;
    return this.products.filter(p => 
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}