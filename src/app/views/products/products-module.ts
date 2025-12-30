import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsRoutingModule } from './products-routing-module';
import {Products} from './products/products';
import {ProductPizza} from './product-pizza/product-pizza';
import {ProductCardComponent} from "./products/product-card/product-card";
import {Title} from "./products/title/title";
import {SharedModule} from '../../shared/shared-module';
import {RouterModule} from '@angular/router';
import {FormsModule} from '@angular/forms';


@NgModule({
    declarations: [Products, ProductPizza, ProductCardComponent, Title],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    RouterModule.forChild([]),
    FormsModule,
    SharedModule
  ],
  exports: [ProductsRoutingModule]
})
export class ProductsModule { }
