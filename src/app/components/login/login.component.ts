import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  submitted = false;
  notification: string | null = null;

  get f() {
    return this.loginForm.controls;
  }

  submitLogin() {
    this.submitted = true;

    if (this.loginForm.valid) {
      this.notification = 'Login successful!';
    } else {
      this.notification = 'Please fix errors before submitting.';
    }
  }
}
