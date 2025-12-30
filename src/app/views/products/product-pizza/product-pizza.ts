import {ChangeDetectorRef, Component, ElementRef, ViewChild} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {ProductService} from '../../../shared/services/product';
import {ProductType} from '../../../../types/product.type';
import {Router} from '@angular/router';

@Component({
  selector: 'app-product-pizza',
  templateUrl: './product-pizza.html',
  styleUrl: './product-pizza.scss',
  standalone: false
})
export class ProductPizza {

  @ViewChild('',{static:true}) linkElement!: ElementRef;

  _product: ProductType;
  get product(): ProductType { return this._product; }




  initial() {
    this.activateRoute.params.subscribe( (params) => {
      if (params['id']) {
        this.prodSrv.getProduct(+ params['id'])
          .subscribe( {
            next: (data:ProductType) => {
              this._product = data;
              this.cdr.markForCheck();
            },
            error: (error) => {this.router.navigate(['/']);}
          })
      } else {this.router.navigate(['/']);}

    })

  }


  constructor( private activateRoute: ActivatedRoute, private prodSrv:ProductService, private router: Router, private  cdr:ChangeDetectorRef ) {
    this._product = { id:0,image: '', title: '', description: '', datetime:''}
    this.initial();
  }

  test_tt() {

  }
}
