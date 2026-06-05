import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Course } from '../services/course.service';

@Directive({
  selector: '[appOnlyPaid]',
  standalone: true
})
export class OnlyPaidDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appOnlyPaid(courses: Course[]) {
    if (!courses || !courses.length) {
      if (this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
      return;
    }

    const hasPaid = courses.some(course => course.isFree === false); // валидация

    if (hasPaid && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!hasPaid && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}