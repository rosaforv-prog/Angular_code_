import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-filter.html',
  styleUrls: ['./course-filter.scss']
})
export class CourseFilterComponent {
  @Input() categories: string[] = [];
  @Input() activeCategory: string = 'Все';
  @Output() categoryChange = new EventEmitter<string>();
  
  selectCategory(category: string) {
    this.categoryChange.emit(category);
  }
}