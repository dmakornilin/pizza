import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Order} from './order/order';
import {AuthGuard} from '../../core/auth/auth-guard';

const routes_order: Routes = [
  {path : '', component: Order, canActivate: [AuthGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes_order)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
