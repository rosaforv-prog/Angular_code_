import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCardComponent } from '../course-card/course-card';
import { Course } from '../../services/course.service';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.scss']
})
export class CourseListComponent {
  @Input() courses: Course[] = [];
  @Input() title: string = 'Список курсов';
  @Output() cardClick = new EventEmitter<Course>();
  
  @ContentChild('customHeader') customHeader!: TemplateRef<any>;
  
  onCardClick(course: Course) {
    console.log('2. Список получил событие', course.name);
    this.cardClick.emit(course);
  }
}