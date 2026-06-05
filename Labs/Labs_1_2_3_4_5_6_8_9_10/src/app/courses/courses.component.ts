import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseListComponent } from './course-list/course-list';
import { CourseFilterComponent } from './course-filter/course-filter';
import { CourseDetailsComponent } from './course-details/course-details';
import { CourseService, Course } from '../services/course.service';
import { HighlightDirective } from '../directives/highlight.directive';
import { OnlyFreeDirective } from '../directives/only-free.directive';
import { OnlyPaidDirective } from '../directives/only-paid.directive';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, CourseListComponent, CourseFilterComponent, CourseDetailsComponent, HighlightDirective, OnlyFreeDirective, OnlyPaidDirective],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent {
  courses: Course[] = [];
  activeCategory: string = 'Все';
  selectedCourse: Course | null = null;
  categories: string[] = ['Все', '2D', '3D', 'Motion', 'Character', 'StopMotion', 'VFX'];

  constructor(private courseService: CourseService) {
    this.courses = this.courseService.getCourses();
  }

  get filteredCourses(): Course[] {
    return this.courseService.getCoursesByCategory(this.activeCategory);
  }

  // ========== ДОБАВЛЕНЫ ДВА НОВЫХ ГЕТТЕРА ==========
  get freeCourses(): Course[] {
    return this.filteredCourses.filter(course => course.isFree === true);
  }

  get paidCourses(): Course[] {
    return this.filteredCourses.filter(course => course.isFree === false);
  }
  // ========== КОНЕЦ ДОБАВЛЕНИЙ ==========

  onCategoryChange(category: string) {
    this.activeCategory = category;
  }

  onCourseClick(course: Course) {
    this.selectedCourse = course;
  }
}