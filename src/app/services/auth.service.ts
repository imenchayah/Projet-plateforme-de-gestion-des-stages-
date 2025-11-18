  // auth.service.ts
  import { Injectable } from '@angular/core';
  import { HttpClient } from '@angular/common/http';
  import { Observable } from 'rxjs';
  import { environment } from '../../environments/environment';

  export interface Profil {
    _id: string;
    userId: string;
    nom: string;
    prenom: string;
    telephone: string;
    niveau: string;
    adresse: string;
    experience: string;
    competences: string;
    formation: string;
    domaine: string;
    email: string;
    image: string;
  }
  export interface encadrant{
    _id: string;
    userId: string;
    nom: string;
    prenom: string;
    telephone: string;
    specialite:string;
    domaine: string;
    image: string;
  }

  export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
}

  @Injectable({
    providedIn: 'root'
  })
  export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/${environment.prefix}`;


    constructor(private http: HttpClient) {}

  // auth.service.ts (ajoute ça)

  private currentUserProfile: Profil | null = null;

  setCurrentUserProfile(profile: Profil) {
    this.currentUserProfile = profile;
    localStorage.setItem('userProfile', JSON.stringify(profile));
  }

  getCurrentUserProfile(): Profil | null {
    if (!this.currentUserProfile) {
      const storedProfile = localStorage.getItem('userProfile');
      if (storedProfile) {
        this.currentUserProfile = JSON.parse(storedProfile);
      }
    }
    return this.currentUserProfile;
  }



  getTokenExpirationDate(token: string): Date | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      if (!payload.exp) return null;
      const date = new Date(0);
      date.setUTCSeconds(payload.exp);
      return date;
    } catch (error) {
      return null;
    }
  }

  isTokenExpired(token: string): boolean {
    const date = this.getTokenExpirationDate(token);
    if (!date) return false;
    return !(date.valueOf() > new Date().valueOf());
  }

  clearUserProfile() {
    this.currentUserProfile = null;
    localStorage.removeItem('userProfile');
  }

  login(email: string, password: string): Observable<{user: {_id: string}, token?: string}> {
    return this.http.post<{user: {_id: string}, token?: string}>(
      `${this.apiUrl}/login`, // Assure-toi que c’est /login ici !
      { email, password }
    );
  }


  // Utilise l'environnement configuré avec 'http://localhost:3001/api'


  getProfilById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/profils/usersId/${id}`);
  }

  getencadrantById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/encadrant/usersId/${id}`);
  }
  postCandidature(formData: FormData): Observable<any> {
  return this.http.post('http://localhost:3001/api/postuler', formData);
}



postSignupencadrant(data: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/register-encadrant`, data);
}
    // auth.service.ts
  postSignup(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }
  postProfil(data: FormData): Observable<any> {
      return this.http.post<any>('http://localhost:3001/api/completer-profil', data);
    }
    getSujetsValides(): Observable<any> {
      return this.http.get<any>('http://localhost:3001/api/projets/encadrant/valides');
    }

 acceptCandidature(id: string) {
  return this.http.put(`http://localhost:3001/api/candidatures/${id}/accepter`, {});
}

refuseCandidature(id: string) {
  return this.http.put(`http://localhost:3001/api/candidatures/${id}/refuser`, {});
}

getAllPostulations() {
  return this.http.get<any[]>('http://localhost:3001/api/postulations'); // adapte l’URL
}

  }
