import { CommonModule } from '@angular/common';
import { Component ,OnInit} from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule,CommonModule, ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']  // <-- au pluriel et en tableau !
})

export class NavbarComponent implements OnInit {
  candidateName: string = '';
  dropdownOpen: boolean = false;

  ngOnInit(): void {
    const profileString = localStorage.getItem('profile');
    if (profileString) {
      const profile = JSON.parse(profileString);
      this.candidateName = profile.prenom + ' ' + profile.nom;
    }
  }
}
