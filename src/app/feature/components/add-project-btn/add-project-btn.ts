import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CreateProjectDialog } from '../create-project-dialog/create-project-dialog';
import { Dialog } from '@angular/cdk/dialog';
import { ProjectsStore } from '../../store';
import { Project } from '../../interfaces';

@Component({
  selector: 'app-add-project-btn',
  templateUrl: './add-project-btn.html',
  styleUrl: './add-project-btn.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddProjectBtn {
  dialog = inject(Dialog);
  store = inject(ProjectsStore);

  addProject() {
    this.dialog
      .open(CreateProjectDialog, {
        width: '550px',
      })
      .closed.subscribe((value) => {
        console.log(value);
        if (value) {
          this.store.add(value as Project);
        }
      });
  }
}
