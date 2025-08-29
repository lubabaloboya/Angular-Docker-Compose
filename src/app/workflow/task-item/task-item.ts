import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { StepItem } from '../step-item/step-item';
import { Task } from '../models/workflow.models';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatSelectModule, StepItem],
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.css']
})
export class TaskItem {
  @Input() task!: Task;
  @Output() statusChange = new EventEmitter<'pending' | 'in-progress' | 'completed' | 'blocked'>();
  @Output() stepStatusChange = new EventEmitter<{stepId: string, status: 'pending' | 'in-progress' | 'completed'}>();

  statuses: ('pending' | 'in-progress' | 'completed' | 'blocked')[] = [
    'pending', 'in-progress', 'completed', 'blocked'
  ];

  onStatusChange(newStatus: 'pending' | 'in-progress' | 'completed' | 'blocked'): void {
    this.statusChange.emit(newStatus);
  }

  onStepStatusChange(stepId: string, status: 'pending' | 'in-progress' | 'completed'): void {
    this.stepStatusChange.emit({stepId, status});
  }
}
