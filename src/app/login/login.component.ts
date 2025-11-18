import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
  this.errorMessage = '';
  this.isLoading = true;

  this.authService.login(this.email, this.password).subscribe({
    next: (res: any) => {
      console.log('Réponse login:', res);

      if (!res.user?.id) {
        throw new Error('Réponse serveur invalide');
      }

      const userId = res.user.id;
      const userRole = res.user.role;
      localStorage.setItem('userId', userId);
      localStorage.setItem('role', userRole); // utile pour plus tard

      if (res.token) {
        localStorage.setItem('token', res.token);
      }

      if (userRole === 'encadrant') {
        this.authService.getencadrantById(userId).subscribe({
          next: (profile) => {
            console.log('Encadrant reçu:', profile);
            localStorage.setItem('profile', JSON.stringify(profile));
            this.isLoading = false;
            this.router.navigate(['/home-encadrant']);
          },
          error: (err) => {
            console.error('Erreur chargement encadrant:', err);
            this.errorMessage = 'Profil encadrant introuvable';
            this.isLoading = false;
          }
        });
      } else {
        this.authService.getProfilById(userId).subscribe({
          next: (profile) => {
            console.log('Profil candidat reçu:', profile);
            localStorage.setItem('profile', JSON.stringify(profile));
            this.isLoading = false;
            this.router.navigate(['/home-condidat']);
          },
          error: (err) => {
            console.error('Erreur chargement profil:', err);
            this.errorMessage = 'Profil candidat introuvable';
            this.isLoading = false;
          }
        });
      }
    },
    error: (err) => {
      console.error('Erreur login:', err);
      this.errorMessage = err.error?.message || 'Erreur de connexion';
      this.isLoading = false;
    }
  });
}
}
