import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { NavbarComponent } from "../../navbar/navbar.component";

@Component({
  selector: 'app-home-condidat',
  standalone: true,
  imports: [NavbarComponent],
  templateUrl: './home-condidat.component.html',
  styleUrls: ['./home-condidat.component.css']
})
export class HomeCondidatComponent implements AfterViewInit {
  @ViewChild('bgCanvas', { static: true }) bgCanvas!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private particles: Particle[] = [];
  private particleCount = 80;
  private animationId = 0;

  ngAfterViewInit(): void {
    const canvas = document.getElementById('bg-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    this.ctx = canvas.getContext('2d')!;
    this.resizeCanvas(canvas);

    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(new Particle(this.width, this.height));
    }

    this.animate(canvas);
    window.addEventListener('resize', () => {
      this.resizeCanvas(canvas);
    });
  }

  private resizeCanvas(canvas: HTMLCanvasElement) {
    this.width = window.innerWidth;
    this.height = window.innerHeight * 0.6;
    canvas.width = this.width;
    canvas.height = this.height;
  }

  private animate(canvas: HTMLCanvasElement) {
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.particles.forEach(p => {
      p.update();
      p.draw(this.ctx);
    });

    this.animationId = requestAnimationFrame(() => this.animate(canvas));
  }
}

class Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;

  constructor(private width: number, private height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.z = Math.random() * 100;
    this.size = this.map(this.z, 0, 100, 1, 4);
    this.speedX = this.map(this.z, 0, 100, 0.1, 0.5);
    this.speedY = this.map(this.z, 0, 100, 0.05, 0.2);
    this.color = `rgba(100, 149, 237, ${this.map(this.z, 0, 100, 0.1, 0.5)})`;

  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x > this.width) this.x = 0;
    if (this.y > this.height) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    const radius = this.size * (this.z / 100);
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 5;
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  private map(value: number, in_min: number, in_max: number, out_min: number, out_max: number) {
    return ((value - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
  }
}
