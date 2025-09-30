import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent, SelectComponent } from '@test2/ui';
import { statuses } from '../../store';

@Component({
  selector: 'app-create-project-dialog',
  templateUrl: './create-project-dialog.html',
  styleUrl: './create-project-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InputComponent, SelectComponent, ReactiveFormsModule],
})
export class CreateProjectDialog {
  dialogRef = inject(DialogRef);
  fb = inject(FormBuilder);

  statuses = statuses;

  form = this.fb.group({
    name: new FormControl('', [Validators.required]),
    owner: new FormControl('', [Validators.required]),
    status: new FormControl('', [Validators.required]),
  });

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    this.dialogRef.close(this.form.value);
  }
}
