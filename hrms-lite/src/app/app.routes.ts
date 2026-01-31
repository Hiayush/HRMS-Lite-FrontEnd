import { Routes } from '@angular/router';

import { Employee } from './employee/employee';
import { ManageAttendance } from './manage-attendance/manage-attendance';

export const routes: Routes = [
  {
    path: 'employees',
    component: Employee
  },
  {
    path: 'attendance',
    component: ManageAttendance
  }

];
