export interface Workflow {
  id: string;
  name: string;
  description: string;
  tasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  steps: Step[];
  dueDate?: Date;
  assignee?: string;
}

export interface Step {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  order: number;
}