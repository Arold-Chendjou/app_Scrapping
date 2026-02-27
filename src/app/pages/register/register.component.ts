import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  formData = {
    full_name: '',
    is_active: true,
    is_superuser: false,
    role: "user",
    preferences: {
      "additionalProp1": {}
    },
    email: '',
    password: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    console.log (this.formData);
    this.http.post('http://127.0.0.1:8000/api/v1/auth/register', this.formData).subscribe({
      next: (res) => {
        alert('Registration successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Erreur complète:', err);
        const message = err.error?.detail || err.error?.message || JSON.stringify(err.error) || 'Une erreur est survenue';
        alert('Registration failed: ' + message);
      }

    });
  }
}
