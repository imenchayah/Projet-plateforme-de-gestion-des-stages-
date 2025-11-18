import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AuthService, Profil } from '../../services/auth.service'; // adapte le chemin si besoin
import { Router, RouterModule } from '@angular/router';
import { NavEncadrantComponent } from '../../nav-encadrant/nav-encadrant.component';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [NavEncadrantComponent,CommonModule,RouterModule],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
// Version améliorée de profile.component.ts
export class ProfilComponent implements OnInit {
  profile: any = {};
  isLoading = true;
  errorMessage = '';
 readonly baseImageUrl = 'http://localhost:3001/uploads/';
  constructor(private authService: AuthService, private router: Router) {}

goToPostules(){
    this.router.navigate(['/notifications']);
  }
  goToNotifications() {
    this.router.navigate(['/notification']);
  }
  ngOnInit() {
    this.loadProfile();
  }
    getImageUrl(imageName: string): string {
    if (!imageName || imageName === 'default-profile.png') {
      return 'assets/user.jpg'; // image par défaut locale
    }
    return this.baseImageUrl + imageName;
  }

  loadProfile(): void {
  const userId = localStorage.getItem('userId');
  console.log('userId from storage:', userId); // 👈 Ajoute cette ligne

  if (!userId) {
    this.errorMessage = 'Utilisateur non identifié';
    this.isLoading = false;
    return;
  }

  this.authService.getencadrantById(userId).subscribe({
    next: (data) => {
      this.profile = data; // 👈 ici
      this.profile = data; // facultatif, si tu veux garder les deux
      this.isLoading = false;
    },
    error: (err) => {
      this.errorMessage = 'Erreur de chargement du profil';
      this.isLoading = false;
      console.error(err);
    }
  });
}
}
