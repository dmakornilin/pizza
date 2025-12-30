import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {About} from '../home/about/about';
import {Products} from './products/products';
import {ProductPizza} from './product-pizza/product-pizza';

const routes_product: Routes = [
  {path : '', component: Products },
  // {path : ':id',   component: ProductPizza  },
];


@NgModule({
  imports: [RouterModule.forChild(routes_product)],
  exports: [RouterModule]
})


export class ProductsRoutingModule { }
