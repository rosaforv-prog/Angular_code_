import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseListComponent } from './course-list/course-list';
import { CourseFilterComponent } from './course-filter/course-filter';
import { CourseDetailsComponent } from './course-details/course-details';
import { CourseService, Course } from '../services/course.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, CourseListComponent, CourseFilterComponent, CourseDetailsComponent],
  templateUrl: './courses.html',      // ← был неправильный путь (было './course-list.html')
  styleUrls: ['./courses.scss']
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

  onCategoryChange(category: string) {
    this.activeCategory = category;
  }

  onCourseClick(course: Course) {
    this.selectedCourse = course;
  }
}