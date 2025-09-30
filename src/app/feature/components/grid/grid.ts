import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectCard } from '../project-card/project-card';
import { Project } from '../../interfaces';

@Component({
  selector: 'app-grid',
  imports: [ProjectCard],
  templateUrl: './grid.html',
  styleUrl: './grid.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Grid {
  projects = input<Project[]>();
}
