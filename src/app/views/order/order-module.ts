import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderRoutingModule } from './order-routing-module';
import {Order} from './order/order';
import {FormsModule} from '@angular/forms';
import {SharedModule} from '../../shared/shared-module';
import {RouterModule} from '@angular/router';
import {Popup} from "../../shared/components/popup/popup";


@NgModule({
  declarations: [Order],
    imports: [
        CommonModule,
        OrderRoutingModule,
        RouterModule.forChild([]),
        FormsModule,
        SharedModule,
        Popup

    ],
  exports: [OrderRoutingModule],
})
export class OrderModule { }
