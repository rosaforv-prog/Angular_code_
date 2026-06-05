import { Component, Input, OnChanges, OnInit, DoCheck, 
         AfterContentInit, AfterContentChecked, AfterViewInit, 
         AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../services/course.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-details.html',
  styleUrls: ['./course-details.scss']
})
export class CourseDetailsComponent implements 
  OnChanges, OnInit, DoCheck, AfterContentInit, 
  AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {

  @Input() course: Course | null = null;
  isVisible: boolean = false;

  // 1. ngOnChanges
  ngOnChanges(changes: SimpleChanges) {
    console.log('1. ngOnChanges - входные данные изменились');
    if (changes['course']) {
      console.log('   Курс изменился на:', changes['course'].currentValue?.name);
    }
  }

  // 2. ngOnInit
  ngOnInit() {
    console.log('2. ngOnInit - компонент инициализирован');
  }

  // 3. ngDoCheck
  ngDoCheck() {
    console.log('3. ngDoCheck - запущена проверка изменений');
  }

  // 4. ngAfterContentInit
  ngAfterContentInit() {
    console.log('4. ngAfterContentInit - контент внедрён');
  }

  // 5. ngAfterContentChecked
  ngAfterContentChecked() {
    console.log('5. ngAfterContentChecked - контент проверен');
  }

  // 6. ngAfterViewInit
  ngAfterViewInit() {
    console.log('6. ngAfterViewInit - представление инициализировано');
  }

  // 7. ngAfterViewChecked
  ngAfterViewChecked() {
    console.log('7. ngAfterViewChecked - представление проверено');
  }

  // 8. ngOnDestroy
  ngOnDestroy() {
    console.log('8. ngOnDestroy - компонент уничтожен');
  }

  showDetails() {
    this.isVisible = true;
  }

  hideDetails() {
    this.isVisible = false;
  }

  highlightPanel() {
    const panel = document.querySelector('.details-panel') as HTMLElement;
    if (panel) {
      panel.style.transition = 'all 0.3s';
      panel.style.transform = 'scale(1.02)';
      panel.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
      setTimeout(() => {
        panel.style.transform = 'scale(1)';
        panel.style.boxShadow = '';
      }, 500);
    }
  }

  logTemplateRef(templateInput: HTMLInputElement) {
    alert(`Вы ввели: ${templateInput.value}`);
    templateInput.value = '';
  }
}