import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Course {
  name: string;
  duration: string;
  level: string;
}

interface Review {
  name: string;
  text: string;
  rating: number;
}

interface Advantage {
  icon: string;
  title: string;
  desc: string;
}

interface TeamMember {
  name: string;
  role: string;
  experience: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.scss']
})
export class AboutComponent {
  schoolInfo = {
    founded: 2015,
    students: 5230,
    courses: 24,
    instructors: 18,
    satisfaction: 98.5
  };
  
  advantages: Advantage[] = [
    { icon: '🎓', title: 'Опытные преподаватели', desc: 'Все преподаватели — действующие аниматоры с опытом работы в крупных студиях' },
    { icon: '🎬', title: 'Практические задания', desc: 'Каждый урок закрепляется практикой. В конце курса — дипломный проект' },
    { icon: '💻', title: 'Доступ к материалам', desc: 'Все записи уроков остаются у вас навсегда' },
    { icon: '🏆', title: 'Помощь в трудоустройстве', desc: 'Помогаем с портфолио и стажировками в анимационных студиях' }
  ];
  
  popularCourses: Course[] = [
    { name: '2D Анимация в After Effects', duration: '8 недель', level: 'Начальный' },
    { name: '3D Анимация в Blender', duration: '12 недель', level: 'Средний' },
    { name: 'Motion Graphics', duration: '6 недель', level: 'Начальный' },
    { name: 'Анимация персонажей', duration: '10 недель', level: 'Продвинутый' },
    { name: 'Stop Motion', duration: '4 недели', level: 'Начальный' }
  ];
  
  reviews: Review[] = [
    { name: 'Анна К.', text: 'Лучшие курсы по анимации! После обучения устроилась в студию на полный день. Спасибо преподавателям!', rating: 5 },
    { name: 'Дмитрий П.', text: 'Материал подаётся очень доступно. Много практики. Рекомендую всем, кто хочет войти в индустрию.', rating: 5 },
    { name: 'Елена С.', text: 'Прошла курс по 2D анимации. Теперь создаю заставки для YouTube-каналов. Очень довольна!', rating: 5 }
  ];
  
  team: TeamMember[] = [
    { name: 'Алексей Смирнов', role: 'Основатель школы', experience: '12 лет в анимации' },
    { name: 'Мария Иванова', role: 'Ведущий преподаватель 2D', experience: '8 лет' },
    { name: 'Дмитрий Петров', role: 'Ведущий преподаватель 3D', experience: '10 лет' }
  ];
  
  showDetails = false;
  selectedTeacher: TeamMember | null = null;
  selectedView: string = 'about';
  isHighlighted = false;
  aboutBgColor = '#f9f9f9';
  
  toggleDetails() {
    this.showDetails = !this.showDetails;
  }
  
  selectTeacher(teacher: TeamMember) {
    this.selectedTeacher = teacher;
    setTimeout(() => {
      this.selectedTeacher = null;
    }, 3000);
  }
  
  changeView(view: string) {
    this.selectedView = view;
  }
  
  toggleHighlight() {
    this.isHighlighted = !this.isHighlighted;
  }
  
  changeBgColor() {
    const colors = ['#f9f9f9', '#e8f0fe', '#fff3e0', '#e6f7e6'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    this.aboutBgColor = randomColor;
  }
  
  getReviewClasses(review: Review): any {
    return {
      'highlighted': this.isHighlighted,
      'high-rating': review.rating >= 5
    };
  }
  
  getDemoStyles(): any {
    return {
      'background-color': '#3f51b5',
      'color': 'white',
      'padding': '20px',
      'border-radius': '12px',
      'text-align': 'center'
    };
  }
}