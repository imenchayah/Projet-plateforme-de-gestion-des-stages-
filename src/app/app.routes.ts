import { PresentationComponent } from './presentation/presentation.component';
import { ProjetFormComponent } from './encadrant/projet-form/projet-form.component';
import { NotificationComponent } from './notification/notification.component';
import { Routes } from '@angular/router';
import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { ProfileComponent } from './candidate/profile/profile.component'; // Corrigé ici

import { NgModule, Component } from '@angular/core';

import { RouterModule } from '@angular/router';

import { ReactiveFormsModule } from '@angular/forms'; // ⬅️ AJOUT ICI
import { CandidateService } from './core/services/candidate.service';
import { CompleterProfilComponent } from './candidate/completer-profil/completer-profil.component';
import { ProposerSujetComponent } from './candidate/proposer-sujet/proposer-sujet.component';
import { SujetsProposesComponent } from './sujets-proposes/sujets-proposes.component';
import { HomeEncadrantComponent } from './encadrant/home-encadrant/home-encadrant.component';
import { HomeCondidatComponent } from './candidate/home-condidat/home-condidat.component';

import { EncadrantComponent } from './encadrant/encadrant.component';
import { ProfilComponent } from './encadrant/profil/profil.component';
import { NotificationsComponent } from './notifications/notifications.component';



// Déclare les routes en premier
export const routes: Routes = [
  { path: '', component: HomeComponent }, // seule route pour la racine
  { path: 'liste', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'proposer-sujet', component: ProposerSujetComponent },
  { path: 'completer-profil', component: CompleterProfilComponent },
  { path: 'sujets-proposes', component: SujetsProposesComponent },
  { path: 'home-encadrant', component: HomeEncadrantComponent },
  { path: 'home_encadrant', component: HomeEncadrantComponent },
  { path: 'notification', component: NotificationComponent },
  { path: 'notifications', component:NotificationsComponent },
  {path:'home-condidat',component:HomeCondidatComponent},
  {path:'encadrant',component:EncadrantComponent},
  {path:'profil',component:ProfilComponent},
  {path:'projet-form',component:ProjetFormComponent},
  {path:'presentation',component:PresentationComponent},

  { path: '**', redirectTo: '/' } // catch-all vers l’accueil
];

@NgModule({
  imports: [RouterModule.forRoot(routes), ReactiveFormsModule], // Utilise ici la variable routes après sa déclaration

  exports: [RouterModule],
  providers: [CandidateService] // Ajoute le service ici si nécessaire
})
export class AppRoutingModule {}
