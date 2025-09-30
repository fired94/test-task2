import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { InputComponent, SelectComponent } from '@test2/ui';
import { ProjectsStore, statuses } from '../../store';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-filter',
  imports: [InputComponent, SelectComponent, ReactiveFormsModule],
  templateUrl: './filter.html',
  styleUrl: './filter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Filter {
  store = inject(ProjectsStore);

  statuses = statuses;

  form = inject(FormBuilder).nonNullable.group({
    search: [''],
    statuses: [''],
    owners: [''],
  });

  constructor() {
    this.form.controls.search.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed())
      .subscribe((value) => this.store.nameFilter.set(value));

    this.form.controls.statuses.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => this.store.statusFilter.set(value));

    this.form.controls.owners.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed())
      .subscribe((value) => this.store.ownerFilter.set(value));
  }

  clearFilters() {
    this.form.reset();
    this.store.clearFilters();
  }
}
