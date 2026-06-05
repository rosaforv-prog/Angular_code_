import { Injectable } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  description: string;
  duration: string;
  level: string;
  price: number;
  rating: number;
  isPopular: boolean;
  category: string;
  isFree: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  
  private courses: Course[] = [
    { id: 1, name: '2D Анимация в After Effects', description: 'Изучите основы 2D анимации', duration: '8 недель', level: 'Начальный', price: 15000, rating: 5, isPopular: true, category: '2D', isFree: false },
    { id: 2, name: '3D Анимация в Blender', description: 'Полный курс по 3D моделированию', duration: '12 недель', level: 'Средний', price: 25000, rating: 5, isPopular: true, category: '3D', isFree: false },
    { id: 3, name: 'Motion Graphics', description: 'Создание динамической графики', duration: '6 недель', level: 'Начальный', price: 12000, rating: 4, isPopular: false, category: 'Motion', isFree: false },
    { id: 4, name: 'Анимация персонажей', description: 'Оживляйте персонажей', duration: '10 недель', level: 'Продвинутый', price: 30000, rating: 5, isPopular: false, category: 'Character', isFree: false },
    { id: 5, name: 'Stop Motion', description: 'Кукольная анимация', duration: '4 недели', level: 'Начальный', price: 8000, rating: 4, isPopular: false, category: 'StopMotion', isFree: true },
    { id: 6, name: 'VFX для анимации', description: 'Спецэффекты и магия', duration: '8 недель', level: 'Продвинутый', price: 28000, rating: 5, isPopular: true, category: 'VFX', isFree: false },
    { id: 7, name: 'Введение в анимацию', description: 'Бесплатный вводный курс', duration: '2 недели', level: 'Начальный', price: 0, rating: 5, isPopular: false, category: '2D', isFree: true }
  ];

  getCourses(): Course[] {
    return this.courses;
  }

  getCoursesByCategory(category: string): Course[] {
    if (category === 'Все') {
      return this.courses;
    }
    return this.courses.filter(course => course.category === category);
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }
}