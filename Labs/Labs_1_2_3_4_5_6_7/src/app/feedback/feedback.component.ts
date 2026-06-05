import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss']
})
export class FeedbackComponent {
  feedbackForm = new FormGroup({
    fio: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]),
    phone: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required]),
    age: new FormControl(null, [Validators.required, Validators.min(18), Validators.max(100)])
  });

  submitted = false;
  submitSuccess = false;

  validatePhone(phone: string): boolean {
    const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    return phoneRegex.test(phone);
  }

  onSubmit() {
    this.submitted = true;
    
    const phone = this.feedbackForm.get('phone')?.value;
    if (phone && !this.validatePhone(phone)) {
      this.feedbackForm.get('phone')?.setErrors({ invalidPhone: true });
      return;
    }

    if (this.feedbackForm.valid) {
      console.log('Форма отправлена:', this.feedbackForm.value);
      this.submitSuccess = true;
      setTimeout(() => {
        this.submitSuccess = false;
      }, 3000);
    }
  }

  resetForm() {
    this.feedbackForm.reset();
    this.submitted = false;
    this.submitSuccess = false;
  }

  get fio() { return this.feedbackForm.get('fio'); }
  get phone() { return this.feedbackForm.get('phone'); }
  get date() { return this.feedbackForm.get('date'); }
  get age() { return this.feedbackForm.get('age'); }
}