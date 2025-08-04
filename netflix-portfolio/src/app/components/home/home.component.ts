import { Component } from '@angular/core';
import { BannerComponent } from '../../components/banner.component';
import { RowComponent } from '../../components/row.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [BannerComponent, RowComponent],
  template: `
    <app-banner></app-banner>
    <app-row></app-row>
  `,
})
export class HomeComponent {}
