import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  HostListener,
} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  thumbnail?: string;
  description: string;
}

@Component({
  selector: 'app-row',
  templateUrl: './row.component.html',
  styleUrls: ['./row.component.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class RowComponent implements AfterViewInit {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;

  projects: Project[] = [
    {
      id: 1,
      title: 'E-commerce Website',
      description: 'An e-commerce platform for car accessories.',
    },
    {
      id: 2,
      title: 'Smart Health Monitor',
      description: 'IoT-based health monitoring system using ESP8266.',
    },
    {
      id: 3,
      title: 'Netflix Portfolio',
      description: 'Netflix-themed portfolio built using Angular.',
    },
    {
      id: 4,
      title: 'Logistics Management',
      description: 'Supply chain optimization using weather APIs.',
    },
    {
      id: 5,
      title: 'Crypto Tracker',
      description: 'Real-time crypto dashboard using CoinGecko API.',
    },
    {
      id: 6,
      title: 'Fitness App',
      description: 'Workout planner with video guidance and timers.',
    },
  ];

  currentPage = 0;
  pageCount: number[] = [];
  autoScrollInterval: any;

  isDragging = false;
  startX = 0;
  scrollLeft = 0;

  constructor(private router: Router) {}

  ngAfterViewInit() {
    this.updatePagination();
    this.autoScrollInterval = setInterval(() => this.scrollRight(), 4000);
  }

  ngOnDestroy() {
    clearInterval(this.autoScrollInterval);
  }

  goToProject(id: number) {
    this.router.navigate(['/project', id]);
  }

  getCardWidth(): number {
    const item =
      this.scrollContainer.nativeElement.querySelector('.scroll-item');
    return item ? item.offsetWidth + 16 : 0;
  }

  updatePagination() {
    const containerWidth = this.scrollContainer.nativeElement.offsetWidth;
    const totalWidth = this.scrollContainer.nativeElement.scrollWidth;
    const pageCount = Math.ceil(totalWidth / containerWidth);
    this.pageCount = Array(pageCount).fill(0);
  }

  scrollRight() {
    const container = this.scrollContainer.nativeElement;
    const cardWidth = this.getCardWidth();
    container.scrollBy({ left: cardWidth * 1, behavior: 'smooth' });
    this.updateCurrentPage();
  }

  updateCurrentPage() {
    const container = this.scrollContainer.nativeElement;
    const containerWidth = container.offsetWidth;
    this.currentPage = Math.round(container.scrollLeft / containerWidth);
  }

  // Drag to scroll
  onDragStart(event: MouseEvent) {
    this.isDragging = true;
    this.startX = event.pageX - this.scrollContainer.nativeElement.offsetLeft;
    this.scrollLeft = this.scrollContainer.nativeElement.scrollLeft;
  }

  onDragging(event: MouseEvent) {
    if (!this.isDragging) return;
    event.preventDefault();
    const x = event.pageX - this.scrollContainer.nativeElement.offsetLeft;
    const walk = (x - this.startX) * 1; // speed factor
    this.scrollContainer.nativeElement.scrollLeft = this.scrollLeft - walk;
  }

  onDragEnd() {
    this.isDragging = false;
    this.updateCurrentPage();
  }

  @HostListener('window:resize')
  onResize() {
    this.updatePagination();
  }
}
