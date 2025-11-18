import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../services/project.service'; // à adapter selon ton projet

@Component({
  selector: 'app-presentation',
  standalone: true,
  templateUrl: './presentation.component.html',
  styleUrls: ['./presentation.component.css']
})
export class PresentationComponent implements OnInit, AfterViewInit {

  stages: any[] = [];
  selectedProjet = 'Tous';
  form!: FormGroup;
  showDropdown = false;
  showSignupOptions = false;

  @ViewChild('partnersCarousel', { static: false }) partnersCarousel!: ElementRef<HTMLDivElement>;
  @ViewChild('collaboratorsCarousel', { static: false }) collaboratorsCarousel!: ElementRef<HTMLDivElement>;
  @ViewChildren('animateOnScroll') animateElements!: QueryList<ElementRef>;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      departmentName: ['', Validators.required]
    });
    this.loadStages();
  }

  ngAfterViewInit(): void {
    if (this.partnersCarousel) {
      this.setupCarousel(this.partnersCarousel.nativeElement);
    }
    if (this.collaboratorsCarousel) {
      this.setupCarousel(this.collaboratorsCarousel.nativeElement);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    this.animateElements.forEach(el => observer.observe(el.nativeElement));
  }

  loadStages(): void {
    this.projectService.getStages().subscribe({
      next: (data) => this.stages = data,
      error: (err) => console.error(err)
    });
  }

  goToSignup(): void {
    this.router.navigate(['/signup']);
  }

  getStages(): any[] {
    if (this.selectedProjet === 'Tous') return this.stages;
    return this.stages.filter(s => s.type === this.selectedProjet);
  }

  private setupCarousel(carousel: HTMLElement): void {
    const images = carousel.querySelectorAll('img');

    images.forEach(img => {
      img.addEventListener('click', () => {
        const scrollAmount = img.clientWidth + 20;
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });
    });

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    carousel.addEventListener('mousedown', (e) => {
      isDown = true;
      carousel.classList.add('active');
      startX = e.pageX - carousel.offsetLeft;
      scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
      isDown = false;
      carousel.classList.remove('active');
    });

    carousel.addEventListener('mouseup', () => {
      isDown = false;
      carousel.classList.remove('active');
    });

    carousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - carousel.offsetLeft;
      const walk = (x - startX) * 2;
      carousel.scrollLeft = scrollLeft - walk;
    });
  }
}
