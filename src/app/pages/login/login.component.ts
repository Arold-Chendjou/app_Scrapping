import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    const body = {
      email: this.username,
      password: this.password
    }
  

  this.http.post<any>('http://127.0.0.1:8000/api/v1/auth/login', body, {
    headers: { 'Content-Type': 'application/json' }
  }).subscribe({
    next: (res) => {
      localStorage.setItem('access_token', res.access_token);
      this.router.navigate(['/']);
    },
    error: (err) => {
      console.error('Login failed', err);
      let errorMessage = 'Login failed';
      
      if (Array.isArray(err.error.detail)) {
        errorMessage = err.error.detail.map((d: any) => d.msg).join(', ');
      } else if (typeof err.error.detail === 'string') {
        errorMessage = err.error.detail;
      }

      alert(errorMessage);
    }
  });

  }

  redirectToFacebook() {
    window.location.href = 'https://www.facebook.com/';
  }
}
