import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-universal-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './universal-card.html',
  styleUrls: ['./universal-card.scss']
})
export class UniversalCardComponent {
  // Привязка элемента DOM к значению компонента (односторонняя)
  @Input() title: string = '';
  @Input() content: string = '';
  @Input() imageUrl: string = '';
  
  // Привязка метода компонента к событию в DOM
  @Output() cardClick = new EventEmitter<string>();
  
  // Для двусторонней привязки
  @Input() rating: number = 0;
  @Output() ratingChange = new EventEmitter<number>();
  
  // Для привязки к классу CSS
  @Input() isActive: boolean = false;
  
  // Для привязки к стилю
  @Input() customColor: string = '#ffffff';
  
  onCardClick() {
    this.cardClick.emit(this.title);
  }
  
  updateRating(value: number) {
    this.rating = value;
    this.ratingChange.emit(this.rating);
  }
}