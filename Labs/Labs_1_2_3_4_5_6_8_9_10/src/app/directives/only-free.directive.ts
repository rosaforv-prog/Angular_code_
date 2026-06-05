import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Course } from '../services/course.service';

@Directive({
  selector: '[appOnlyFree]',
  standalone: true
})
export class OnlyFreeDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appOnlyFree(courses: Course[]) {
    if (!courses || !courses.length) {
      if (this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
      return;
    }

    const hasFree = courses.some(course => course.isFree === true);

    if (hasFree && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!hasFree && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}