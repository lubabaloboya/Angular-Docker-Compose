import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WorkflowService } from '../services/workflow.services';
import { Workflow } from '../models/workflow.models';

@Component({
  selector: 'app-workflow-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './workflow-list.html',
  styleUrls: ['./workflow-list.css']
})
export class WorkflowList implements OnInit {
  workflows: Workflow[] = [];

  constructor(private workflowService: WorkflowService) { }

  ngOnInit(): void {
    this.workflowService.getWorkflows().subscribe(workflows => {
      this.workflows = workflows;
    });
  }
}
