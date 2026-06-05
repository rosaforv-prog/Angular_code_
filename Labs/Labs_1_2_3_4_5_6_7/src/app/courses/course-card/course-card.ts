import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../services/course.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.scss']
})
export class CourseCardComponent {
  @Input() course!: Course;
  @Input() index: number = 0;
  @Output() cardClick = new EventEmitter<Course>();
  
  onCardClick() {
    console.log('1. Карточка кликнута', this.course.name);
    this.cardClick.emit(this.course);
  }
  
  getCardClasses(): any {
    return {
      'popular': this.course.isPopular,
      'high-rating': this.course.rating >= 5
    };
  }
}