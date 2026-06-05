import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  // ========== ДЛЯ PROPERTY BINDING ==========
  courseImageUrl = 'https://cdn-icons-png.flaticon.com/512/1995/1995571.png';
  imageWidth = 80;
  imageHeight = 80;
  
  // ========== ДЛЯ EVENT BINDING ==========
  buttonClickMessage = '';
  
  // ========== ДЛЯ TWO-WAY BINDING ==========
  newComment = '';
  
  // ========== ДЛЯ ATTRIBUTE BINDING ==========
  inputPlaceholder = 'Напишите ваш комментарий...';
  inputMaxLength = 100;
  
  // ========== ДЛЯ CLASS BINDING ==========
  isSpecial = false;
  
  // ========== ДЛЯ STYLE BINDING ==========
  commentBoxColor = '#f9f9f9';
  
  // ========== МАССИВ КОММЕНТАРИЕВ ==========
  comments: string[] = [];
  
  buttonClicked() {
    this.buttonClickMessage = 'Кнопка нажата! Событие сработало!';
    setTimeout(() => {
      this.buttonClickMessage = '';
    }, 3000);
  }
  
  addComment() {
    if (this.newComment.trim()) {
      this.comments.push(this.newComment);
      this.newComment = '';
    }
  }
  
  toggleSpecial() {
    this.isSpecial = !this.isSpecial;
  }
  
  changeColor() {
    const colors = ['#f9f9f9', '#e8f0fe', '#fff3e0', '#e6f7e6', '#fce4ec'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    this.commentBoxColor = randomColor;
  }
}