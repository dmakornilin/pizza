import {Routes} from '@angular/router';
import {Layout} from './views/layout';


export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {path: '', loadChildren: () => import('./views/home/home-module').then(m => m.HomeModule)},
      {path : 'products', loadChildren: ()=> import('./views/products/products-module').then(m => m.ProductsModule)   },
      {path : 'order', loadChildren: ()=> import('./views/order/order-module').then(m => m.OrderModule)   },
    ],
  },
  {path: '**', redirectTo: ''},
]


// {path : '', component: MainPizza },
// {path : 'products', component: Products },
// {path : 'products/:id', component: ProductPizza },
// {path : 'order', component: Order},
// // {path : 'order', component: Order, canActivate: [AuthGuard] },
// // {path : 'pizza', component : ProductsModule },
// {path:'about', component: About},
// {
//   path: 'about', loadChildren:() => import('./views/home/about/about.html').then(m => m.Ab),
// },
// {path : '**', redirectTo: ''},
// {path : '**', component: Order },
// ];

