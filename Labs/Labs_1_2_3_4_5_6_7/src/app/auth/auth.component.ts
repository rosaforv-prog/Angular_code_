import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent {
  model = {
    email: '',
    password: ''
  };
  
  submitted = false;
  submitSuccess = false;

  onSubmit(form: NgForm) {
    this.submitted = true;
    if (form.valid) {
      console.log('Форма отправлена:', this.model);
      this.submitSuccess = true;
      setTimeout(() => {
        this.submitSuccess = false;
      }, 3000);
    }
  }
}