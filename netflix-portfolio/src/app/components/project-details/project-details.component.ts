import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.scss'],
  imports: [CommonModule],
})
export class ProjectDetailsComponent implements OnInit {
  projectId!: number;
  project: any;

  projects = [
    {
      id: 1,
      title: 'E-commerce Website',
      description: 'An e-commerce platform for car accessories.',
    },
    {
      id: 2,
      title: 'Smart Health Monitor',
      description: 'IoT-based health monitoring system using ESP8266.',
      techStack: 'React.JS, Node.JS, Arduino IDE',
      date: 'May 2025',
      status: 'Completed',
      features: [
        'Responsive design with Bootstrap and SCSS',
        'Dynamic project routing using Angular Router',
        'Dark mode UI with Netflix aesthetic',
        'Reusable components for banner, navbar, and rows',
      ],
      link: 'https://github.com/your-repo',
      screenshots: ['../../../assets/hero.jpg', '../../../assets/hero.jpg'],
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

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    this.project = this.projects.find((p) => p.id === this.projectId);
  }
}
