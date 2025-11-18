import { NavEncadrantComponent } from './../../nav-encadrant/nav-encadrant.component';
import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-home-encadrant',
  standalone: true,
  imports: [NavEncadrantComponent],
  templateUrl: './home-encadrant.component.html',
  styleUrls: ['./home-encadrant.component.css']
})
export class HomeEncadrantComponent implements AfterViewInit {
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

    // Create particles
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(new Particle(this.width, this.height));
    }

    // Start animation loop
    this.animate(canvas);
    // Resize listener
    window.addEventListener('resize', () => {
      this.resizeCanvas(canvas);
    });
  }

  private resizeCanvas(canvas: HTMLCanvasElement) {
    this.width = window.innerWidth;
    this.height = window.innerHeight * 0.6; // approximate header height
    canvas.width = this.width;
    canvas.height = this.height;
  }

  private animate(canvas: HTMLCanvasElement) {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw and update particles
    this.particles.forEach(p => {
      p.update();
      p.draw(this.ctx);
    });

    // Request next frame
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
    this.z = Math.random() * 100; // depth for 3D effect
    this.size = this.map(this.z, 0, 100, 1, 4);
    this.speedX = this.map(this.z, 0, 100, 0.1, 0.5);
    this.speedY = this.map(this.z, 0, 100, 0.05, 0.2);
 this.color = `rgba(100, 149, 237, ${this.map(this.z, 0, 100, 0.1, 0.5)})`;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Wrap around
    if (this.x > this.width) this.x = 0;
    if (this.y > this.height) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    // 3D effect by changing size based on z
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
