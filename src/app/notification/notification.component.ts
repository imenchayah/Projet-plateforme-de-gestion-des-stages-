import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavEncadrantComponent } from '../nav-encadrant/nav-encadrant.component';
import { HttpClient } from '@angular/common/http';

interface Sujet {
  nomCandidat: string;
  titre: string;
  description: string;
  technologie: string;
  entreprise: string;
  emailEntreprise: string;
  cvPath?: string;
  _id?: string; // si tu utilises MongoDB ou un identifiant pour les requêtes
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule, NavEncadrantComponent],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {
  sujets: Sujet[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchSujets();
  }

  fetchSujets(): void {
    this.http.get<Sujet[]>('http://localhost:3001/api/sujets/avec-candidat').subscribe(
      (data) => this.sujets = data,
      (error) => console.error('Erreur lors du chargement des sujets', error)
    );
  }

  validerSujet(sujet: Sujet): void {
    this.http.post(`http://localhost:3001/api/sujets/${sujet._id}/valider`, {}).subscribe(
      () => {
        alert('Sujet validé avec succès !');
        this.fetchSujets(); // rafraîchir la liste
      },
      (error) => console.error('Erreur lors de la validation du sujet', error)
    );
  }

  refuserSujet(sujet: Sujet): void {
    this.http.post(`http://localhost:3001/api/sujets/${sujet._id}/refuser`, {}).subscribe(
      () => {
        alert('Sujet refusé.');
        this.fetchSujets(); // rafraîchir la liste
      },
      (error) => console.error('Erreur lors du refus du sujet', error)
    );
  }

  getCvUrl(cvPath: string): string {
    return 'http://localhost:3001/' + cvPath.replace(/\\/g, '/');
  }
  ouvrirCv(cvPath: string) {
  const url = this.getCvUrl(cvPath);
  window.open(url, '_blank');
}

}
