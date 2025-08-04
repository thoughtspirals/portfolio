import { Routes } from '@angular/router';
import { RowComponent } from './components/row.component';
import { ProjectDetailsComponent } from './components/project-details/project-details.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'project/:id', component: ProjectDetailsComponent },
];
