import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router'; // ✅ IMPORT CORRECT
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../navbar/navbar.component';
import { AbstractControl } from '@angular/forms';

import Swal from 'sweetalert2';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [NavbarComponent, ReactiveFormsModule, HttpClientModule, CommonModule],
  templateUrl: './completer-profil.component.html',
  styleUrls: ['./completer-profil.component.css']
})
export class CompleterProfilComponent {
  profilForm: FormGroup;
  avatarPreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router // ✅ injection correcte

  ) {
    this.profilForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^\+?\d{8,15}$/)]],
      niveau: ['', Validators.required],
      adresse: [''],
      experience: [''],
      competences: [''],
      formation: [''],
      domaineRecherche: [''],
      email: ['', [Validators.required, Validators.email]],
      image: [''],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: this.passwordMatchValidator });
}
stages: any[] = [];
  selectedProjet = 'Tous';
  form!: FormGroup;

  showDropdown = false;
  showSignupOptions = false;




  goToSignup() {
    this.router.navigate(['/signup']);
  }

  getStages() {
    if (this.selectedProjet === 'Tous') return this.stages;
    return this.stages.filter(s => s.type === this.selectedProjet);
  }
passwordMatchValidator(group: AbstractControl) {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password === confirm ? null : { passwordMismatch: true };
}
imagePreview: string | ArrayBuffer | null = null;

onImageSelected(event: Event): void {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result;
    };
    reader.readAsDataURL(file);
  }
}


  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.avatarPreview = reader.result;
        this.profilForm.patchValue({ image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  }

 onSubmit() {
  if (this.profilForm.valid) {
    const formValue = this.profilForm.value;

    const formData = new FormData();
    formData.append('nom', formValue.nom);
    formData.append('prenom', formValue.prenom);
    formData.append('telephone', formValue.telephone);
    formData.append('niveau', formValue.niveau);
    formData.append('adresse', formValue.adresse || '');
    formData.append('experience', formValue.experience || '');
    formData.append('competences', formValue.competences || '');
    formData.append('formation', formValue.formation || '');
    formData.append('domaineRecherche', formValue.domaineRecherche || '');
    formData.append('email', formValue.email);
    formData.append('password', formValue.password);
    formData.append('role', 'candidat');

    const imageFile = (document.getElementById('image') as HTMLInputElement)?.files?.[0];
    if (imageFile) {
      formData.append('image', imageFile);
    }

    this.http.post('http://localhost:3001/api/register', formData).subscribe({
      next: (res: any) => {
        Swal.fire({
          title: 'Succès 🎉',
          text: res.message || 'Inscription réussie !',
          icon: 'success',
          confirmButtonText: 'OK',
          confirmButtonColor: '#4CAF50'
        }).then(() => {
          if (res.message === 'Utilisateur enregistré avec succès') {
            this.router.navigate(['/login']);
          }
        });
      },
      error: (err) => {
        Swal.fire({
          title: 'Erreur',
          text: err.error.message || 'Erreur lors de l\'inscription',
          icon: 'error',
          confirmButtonText: 'Fermer',
          confirmButtonColor: '#d33'
        });
      }
    });
  } else {
    Swal.fire({
      title: 'Formulaire invalide',
      text: 'Veuillez remplir tous les champs correctement.',
      icon: 'warning',
      confirmButtonText: 'OK'
    });
  }
}
}
