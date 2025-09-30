import { Injectable, computed, effect, signal, inject } from '@angular/core';
import { Project, Status } from '../interfaces';
import { LocalStorageService } from '@test2/core';

export const statuses = [
  {
    value: Status.Active,
    label: Status.Active,
    disabled: false,
  },
  {
    value: Status.Completed,
    label: Status.Completed,
    disabled: false,
  },
  {
    value: Status.Overdue,
    label: Status.Overdue,
    disabled: false,
  },
  {
    value: Status.Pending,
    label: Status.Pending,
    disabled: false,
  },
];

@Injectable({
  providedIn: 'root',
})
export class ProjectsStore {
  private readonly STORAGE_KEY = 'projects';
  private localStorageService = inject(LocalStorageService);

  private _projects = signal<Project[]>(this.loadFromStorage());

  // Filter signals
  statusFilter = signal<string | null>(null);
  nameFilter = signal<string>('');
  ownerFilter = signal<string>('');

  projects = computed(() => this._projects());
  count = computed(() => this._projects().length);

  filteredProjects = computed(() => {
    const projects = this._projects();
    const status = this.statusFilter();
    const name = this.nameFilter().toLowerCase().trim();
    const owner = this.ownerFilter().toLowerCase().trim();

    return projects.filter((project) => {
      const matchesStatus = !status || project.status === status;
      const matchesName = !name || project.name.toLowerCase().includes(name);
      const matchesOwner = !owner || project.owner.toLowerCase().includes(owner);

      return matchesStatus && matchesName && matchesOwner;
    });
  });

  constructor() {
    effect(() => {
      this.saveToStorage(this._projects());
    });
  }

  clearFilters(): void {
    this.statusFilter.set(null);
    this.nameFilter.set('');
    this.ownerFilter.set('');
  }

  add(project: Omit<Project, 'id' | 'createdAt'>): void {
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      deadline: new Date(),
    };
    this._projects.update((projects) => [...projects, newProject]);
  }

  update(id: string, updates: Partial<Omit<Project, 'id'>>): void {
    this._projects.update((projects) => projects.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }

  private loadFromStorage(): Project[] {
    return this.localStorageService.getItem<Project[]>(this.STORAGE_KEY) ?? [];
  }

  private saveToStorage(projects: Project[]): void {
    this.localStorageService.setItem(this.STORAGE_KEY, projects);
  }
}
