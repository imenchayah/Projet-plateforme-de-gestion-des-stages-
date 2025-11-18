import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { NavbarComponent } from "../navbar/navbar.component";
import Swal from 'sweetalert2';
import { NavEncadrantComponent } from "../nav-encadrant/nav-encadrant.component";

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [RouterModule, HttpClientModule, CommonModule, NavbarComponent, NavEncadrantComponent],
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  notifications: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.authService.getAllPostulations().subscribe({
      next: data => this.notifications = data,
      error: err => console.error('Erreur chargement postulations', err)
    });
  }

  accepter(notification: any): void {
    console.log('Acceptation candidature ID:', notification._id);

    this.authService.acceptCandidature(notification._id).subscribe({
      next: () => {
        Swal.fire({
          title: 'Succès 🎉',
          text: 'Candidature acceptée avec succès !',
          icon: 'success',
          confirmButtonText: 'OK',
          confirmButtonColor: '#4CAF50'
        }).then(() => {
          this.loadNotifications(); // Recharge les notifications
        });
      },
      error: err => {
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de l’acceptation.',
          icon: 'error',
          confirmButtonText: 'Fermer',
          confirmButtonColor: '#d33'
        });
        console.error('Erreur acceptCandidature:', err);
      }
    });
  }


refuser(notification: any): void {
    this.authService.refuseCandidature(notification._id).subscribe({
      next: () => {
        Swal.fire({
          title: 'Refusé ❌',
          text: 'Candidature refusée avec succès.',
          icon: 'info',
          confirmButtonText: 'OK',
          confirmButtonColor: '#d33'
        }).then(() => {
          this.loadNotifications(); // Recharge la liste
        });
      },
      error: err => {
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors du refus.',
          icon: 'error',
          confirmButtonText: 'Fermer',
          confirmButtonColor: '#d33'
        });
        console.error('Erreur refusCandidature:', err);
      }
    });
  }

ouvrirCv(cvPath: string): void {
  const url = `http://localhost:3001/${cvPath.replace(/\\/g, '/')}`;
  window.open(url, '_blank');
}
}
