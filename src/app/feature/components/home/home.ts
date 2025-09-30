import { ProjectsStore } from '../../store';

import { LayoutComponent } from '@test2/feature';
import { Filter } from '../filter/filter';
import { Grid } from '../grid/grid';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AddProjectBtn } from '../add-project-btn/add-project-btn';

@Component({
  selector: 'app-home',
  imports: [LayoutComponent, Filter, Grid, AddProjectBtn],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  store = inject(ProjectsStore);
}
