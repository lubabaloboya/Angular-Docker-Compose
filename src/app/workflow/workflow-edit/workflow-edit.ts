import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { WorkflowService } from '../services/workflow.services';
import { Router, ActivatedRoute } from '@angular/router';
import { Workflow } from '../models/workflow.models';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-workflow-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './workflow-edit.html',
  styleUrls: ['./workflow-edit.css']
})
export class WorkflowEdit implements OnInit{
  workflowForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  workflowId!: string;

  constructor(
    private fb: FormBuilder,
    private workflowService: WorkflowService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.workflowForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        this.workflowId = params.get('id')!;
        return this.workflowService.getWorkflowById(this.workflowId);
      })
    ).subscribe({
      next: (workflow) => {
        if (workflow) {
          this.workflowForm.patchValue({
            name: workflow.name,
            description: workflow.description
          });
        }
      },
      error: (error) => {
        this.errorMessage = 'Failed to load workflow. Please try again.';
        console.error('Error loading workflow:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.workflowForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const updatedWorkflow: Partial<Workflow> = {
      name: this.workflowForm.value.name,
      description: this.workflowForm.value.description
    };

    this.workflowService.updateWorkflow(this.workflowId, updatedWorkflow).subscribe({
      next: () => {
        this.router.navigate(['/workflows', this.workflowId]);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to update workflow. Please try again.';
        console.error('Error updating workflow:', error);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/workflows', this.workflowId]);
  }
}
