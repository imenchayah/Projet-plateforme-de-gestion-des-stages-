import { encadrant } from './../services/auth.service';
import { Component ,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // souvent nécessaire pour *ngIf, *ngFor...
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-encadrant',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './nav-encadrant.component.html',
  styleUrls: ['./nav-encadrant.component.css']
})
export class NavEncadrantComponent implements OnInit {
  encadrantName: string = '';
  dropdownOpen: boolean = false;

  showDropdown = false;
  showSignupOptions = false;
notificationsOpen = false;

toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
    // Si on ferme le menu principal, on ferme aussi les notifications
    if (!this.dropdownOpen) {
      this.notificationsOpen = false;
    }
  }

toggleNotifications() {
  this.notificationsOpen = !this.notificationsOpen;
}
  ngOnInit(): void {
    const profileString = localStorage.getItem('profile');
    if (profileString) {
      const profile = JSON.parse(profileString);
      this.encadrantName = profile.prenom + ' ' + profile.nom;
    }
  }
}


