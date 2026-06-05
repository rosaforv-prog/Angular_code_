import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss']
})
export class FeedbackComponent {
  model = {
    fio: '',
    phone: '',
    date: '',
    age: null as number | null
  };

  submitted = false;
  submitSuccess = false;

  // Валидация телефона (российский формат)
  validatePhone(phone: string): boolean {
    const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    return phoneRegex.test(phone);
  }

  onSubmit(form: NgForm) {
    this.submitted = true;
    
    // Дополнительная валидация телефона
    if (this.model.phone && !this.validatePhone(this.model.phone)) {
      form.controls['phone']?.setErrors({ invalidPhone: true });
      return;
    }

    if (form.valid) {
      console.log('Форма отправлена:', this.model);
      this.submitSuccess = true;
      setTimeout(() => {
        this.submitSuccess = false;
      }, 3000);
    }
  }

  resetForm(form: NgForm) {
    form.resetForm();
    this.model = {
      fio: '',
      phone: '',
      date: '',
      age: null
    };
    this.submitted = false;
    this.submitSuccess = false;
  }
}