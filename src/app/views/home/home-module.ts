import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing-module';
import {About} from './about/about';
import {MainPizza} from './main-pizza/main-pizza';
import {SharedModule} from '../../shared/shared-module';
import {RouterModule} from '@angular/router';
import {NgbInputDatepicker, NgbModalModule} from '@ng-bootstrap/ng-bootstrap';
import {NgModule} from '@angular/core';
import {Popup} from '../../shared/components/popup/popup';


@NgModule({
  declarations: [About,  MainPizza],
  imports: [
    CommonModule,
    RouterModule.forChild([
        {path: 'about', component: About},
      ]
    ),
    HomeRoutingModule,
    SharedModule,
    NgbModalModule,
    NgbInputDatepicker,
    Popup
  ],
  exports: [HomeRoutingModule]
})
export class HomeModule { }
