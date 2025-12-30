import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {About} from './about/about';

const routes_about: Routes = [
  {path : 'about', component: About },
];

@NgModule({
  imports: [RouterModule.forChild(routes_about)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
