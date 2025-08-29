import { Injectable } from '@angular/core';
import { Workflow, Task, Step } from '../models/workflow.models';
import { of, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WorkflowService {
  private http = inject(HttpClient);
  private apiBaseUrl = '/api';
  private workflows: Workflow[] = [
    {
      id: '1',
      name: 'Onboarding Process',
      description: 'New employee onboarding workflow',
      createdAt: new Date(),
      updatedAt: new Date(),
      tasks: [
        {
          id: '1-1',
          name: 'Document Submission',
          description: 'Submit required documents',
          status: 'completed',
          steps: [
            { id: '1-1-1', name: 'Upload ID', description: 'Upload government ID', status: 'completed', order: 1 },
            { id: '1-1-2', name: 'Sign Contract', description: 'Sign employment contract', status: 'completed', order: 2 }
          ]
        },
        {
          id: '1-2',
          name: 'IT Setup',
          description: 'Set up computer and accounts',
          status: 'in-progress',
          steps: [
            { id: '1-2-1', name: 'Create Email', description: 'IT to create company email', status: 'completed', order: 1 },
            { id: '1-2-2', name: 'Configure Laptop', description: 'Set up and deliver laptop', status: 'in-progress', order: 2 },
            { id: '1-2-3', name: 'Access Setup', description: 'Configure system access', status: 'pending', order: 3 }
          ]
        }
      ]
    },
    {
    id: '2',
      name: 'Onboarding Process2',
      description: 'New employee onboarding workflow2',
      createdAt: new Date(),
      updatedAt: new Date(),
      tasks: [
        {
          id: '2-1',
          name: 'Document Submission2',
          description: 'Submit required documents2',
          status: 'completed',
          steps: [
            { id: '2-1-1', name: 'Upload ID', description: 'Upload government ID', status: 'completed', order: 1 },
            { id: '2-1-2', name: 'Sign Contract', description: 'Sign employment contract', status: 'completed', order: 2 }
          ]
        },
        {
          id: '2-2',
          name: 'IT Setup2',
          description: 'Set up computer and accounts2',
          status: 'in-progress',
          steps: [
            { id: '2-2-1', name: 'Create Email', description: 'IT to create company email', status: 'completed', order: 1 },
            { id: '2-2-2', name: 'Configure Laptop', description: 'Set up and deliver laptop', status: 'in-progress', order: 2 },
            { id: '2-2-3', name: 'Access Setup', description: 'Configure system access', status: 'pending', order: 3 }
          ]
        }
      ],
    }
  ];

  constructor() { }

  getWorkflows(): Observable<Workflow[]> {
    return this.http.get<Workflow[]>(`${this.apiBaseUrl}/workflows`);
  }

  getWorkflowById(id: string): Observable<Workflow | undefined> {
    return this.http.get<Workflow>(`${this.apiBaseUrl}/workflows/${id}`);
  }

  updateTaskStatus(workflowId: string, taskId: string, status: 'pending' | 'in-progress' | 'completed' | 'blocked'): Observable<boolean> {
    return this.http.patch(`${this.apiBaseUrl}/workflows/${workflowId}/tasks/${taskId}/status`, { status }) as unknown as Observable<boolean>;
  }

  updateStepStatus(workflowId: string, taskId: string, stepId: string, status: 'pending' | 'in-progress' | 'completed'): Observable<boolean> {
    return this.http.patch(`${this.apiBaseUrl}/workflows/${workflowId}/tasks/${taskId}/steps/${stepId}/status`, { status }) as unknown as Observable<boolean>;
  }

  createWorkflow(workflow: Partial<Workflow>): Observable<Workflow> {
    return this.http.post<Workflow>(`${this.apiBaseUrl}/workflows`, workflow);
  }

  updateWorkflow(id: string, updates: Partial<Workflow>): Observable<boolean> {
    return this.http.put(`${this.apiBaseUrl}/workflows/${id}`, updates) as unknown as Observable<boolean>;
  }
}