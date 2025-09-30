export enum Status {
  Active = 'active',
  Completed = 'completed',
  Pending = 'pending',
  Overdue = 'overdue',
}

export interface Project {
  id: string;
  name: string;
  owner: string;
  deadline: Date;
  status: Status;
}
