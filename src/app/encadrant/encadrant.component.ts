import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-encadrant',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NavbarComponent,RouterModule],
  templateUrl: './encadrant.component.html',
  styleUrls: ['./encadrant.component.css']
})
export class EncadrantComponent {

  profilForm: FormGroup;
  imagePreview: string | ArrayBuffer | null = null;

  domainesOptions: string[] = ['Informatique', 'Électrique'];
  specialitesOptions: string[] = [];

  specialitesParDomaine: { [key: string]: string[] } = {
    Informatique: [
      'Développement Web',
      'Développement Mobile',
      'Data Science',
      'Réseaux',
      'Cybersécurité',
      'Autre'
    ],
    Électrique: [
      'IoT',
      'Automatique',
      'Électronique de puissance',
      'Télécommunications',
      'Énergie renouvelable',
      'Autre'
    ]
  };

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.profilForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.pattern(/^\+?\d{8,15}$/)]],
      domaine: ['', Validators.required],
      specialite: ['', Validators.required],
      adresse: [''],
      experience: [''],
      competences: [''],
      formation: [''],
      image: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });

    // Mise à jour des spécialités quand le domaine change
    this.profilForm.get('domaine')?.valueChanges.subscribe(selected => {
      this.specialitesOptions = this.specialitesParDomaine[selected] || [];
      this.profilForm.get('specialite')?.setValue('');
    });
  }

  // Getter pour savoir si les mots de passe ne correspondent pas
  get passwordMismatch(): boolean {
    return this.profilForm.errors?.['passwordMismatch'] && this.profilForm.get('confirmPassword')?.touched;
  }

  // Validator personnalisé pour la correspondance des mots de passe
 passwordMatchValidator(formGroup: FormGroup) {
  const password = formGroup.get('password')?.value;
  const confirmPassword = formGroup.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { passwordMismatch: true };
}


  // Méthode pour savoir si un champ est invalide et touché (pour afficher l’erreur)
  isInvalid(controlName: string): boolean {
    const control = this.profilForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  // Gestion de l’image sélectionnée
  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        this.profilForm.patchValue({ image: reader.result });
      };
      reader.readAsDataURL(file);
    } else {
      alert('Veuillez sélectionner une image valide.');
    }
  }

  // Soumission du formulaire
onSubmit() {
  if (this.profilForm.valid) {
    const formData = this.profilForm.value;

    this.http.post('http://localhost:3001/api/register-encadrant', formData).subscribe({
      next: res => {
        Swal.fire({
          title: 'Succès ✅',
          text: 'Encadrant enregistré avec succès !',
          icon: 'success',
          confirmButtonText: 'Se connecter',
          confirmButtonColor: '#3085d6'
        }).then(() => {
          this.router.navigate(['/login']); // Redirection après confirmation
        });
      },
      error: err => {
        console.error('Erreur lors de la sauvegarde du profil', err);
        Swal.fire({
          title: 'Erreur ❌',
          text: err.error?.message || 'Erreur lors de la sauvegarde du profil.',
          icon: 'error',
          confirmButtonText: 'Fermer',
          confirmButtonColor: '#d33'
        });
      }
    });

  } else {
    this.profilForm.markAllAsTouched(); // pour déclencher la validation
    Swal.fire({
      title: 'Formulaire invalide',
      text: 'Veuillez remplir tous les champs obligatoires correctement.',
      icon: 'warning',
      confirmButtonText: 'OK'
    });
  }
}
}
