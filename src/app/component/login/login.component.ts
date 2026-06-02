import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgIf,NgClass } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgClass],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private http: HttpClient) {}
  message: string = '';
  isError: boolean = false;

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      console.log('Form is invalid');
      return;
    }

    const formData = this.loginForm.value;

    console.log('Sending data:', formData);

    const apiUrl = 'https://localhost:7262/Login';

    this.http.post(apiUrl, formData).subscribe({
      next: (response) => {
        this.message = 'Login successful!';
        this.isError = false;
        console.log('Login successful:', response);


      },
      error: (error) => {
        this.message = 'Login failed!';
        this.isError = true;
        console.error('Login failed:', error);
      }
    });
  }
 
  }






