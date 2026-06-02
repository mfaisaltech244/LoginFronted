import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf,NgClass } from '@angular/common';
import { first, last, min } from 'rxjs';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  RegisterForm = new FormGroup({
    firstname: new FormControl('',[Validators.required, Validators.minLength(3),Validators.maxLength(10)]),
    lastname: new FormControl('',[Validators.required, Validators.minLength(3),Validators.maxLength(10)]),
    username: new FormControl('',[Validators.required, Validators.minLength(4),Validators.maxLength(20)]),
    age: new FormControl('',[Validators.required, Validators.min(18),Validators.max(100)]),
    email: new FormControl('',[Validators.required, Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(6),Validators.maxLength(20)]),
  });
  constructor(private http: HttpClient) {}
  message: string = '';
  messageError: boolean = false;
  messageError1: string = '';
  onSubmit() {
    if (this.RegisterForm.invalid) {
      console.log('Form is invalid');
      this.messageError = true;
      return;
    }else{ 
      this.http.post('https://localhost:7262/Register', this.RegisterForm.value).subscribe({
        next: (response) => {
          this.message = 'Registration successful!';
        },
        error: (error) => {
          console.error('Registration failed:', error);
          this.messageError1 = 'Registration failed. Please try again.';
        }
      });
    }
  }
}
