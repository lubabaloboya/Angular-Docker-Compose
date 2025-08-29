import { Routes } from '@angular/router';

import { WorkflowList } from './workflow/workflow-list/workflow-list';
import { WorkflowDetail } from './workflow/workflow-detail/workflow-detail';
import { WorkflowCreate } from './workflow/workflow-create/workflow-create';
import { WorkflowEdit } from './workflow/workflow-edit/workflow-edit';
import { Layout } from './layout/layout';
//import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: '/workflows', pathMatch: 'full' },
      { 
        path: 'workflows', 
        children: [
          { path: '', component: WorkflowList, title: 'Workflows' },
          { path: 'create', component: WorkflowCreate, title: 'Create Workflow' },
          { path: ':id', component: WorkflowDetail, title: 'Workflow Details' },
          { path: ':id/edit', component: WorkflowEdit, title: 'Edit Workflow' },
        ]
      },
      { path: 'workflow', redirectTo: '/workflows', pathMatch: 'full' },
    ]
  },
  
  // 404 Not Found
  //{ path: '**', component: NotFound, title: 'Page Not Found' }
];