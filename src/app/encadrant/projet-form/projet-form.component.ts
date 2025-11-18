import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
 import { HttpHeaders } from '@angular/common/http';
import { NavEncadrantComponent } from "../../nav-encadrant/nav-encadrant.component";

@Component({
  selector: 'app-projet-form',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule, FormsModule, NavEncadrantComponent],
  templateUrl: './projet-form.component.html',
  styleUrls: ['./projet-form.component.css']
})
export class ProjetFormComponent {
  projet = {
    titre: '',
    description: '',
    type: '',
    technologie: ''};

  constructor(private http: HttpClient) {}



onSubmit() {
  console.log('Données envoyées :', this.projet);
  const token = localStorage.getItem('token'); // ou autre méthode pour récupérer le token

  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

  this.http.post('http://localhost:3001/api/projetsencad', this.projet, { headers }).subscribe({
    next: (res) => {
      console.log('Projet ajouté avec succès:', res);
      alert('Projet ajouté avec succès !');
    },
    error: (err) => {
      console.error('Erreur lors de l\'ajout du projet:', err);
      alert('Erreur lors de l\'ajout du projet.');
    }
  });
}}
