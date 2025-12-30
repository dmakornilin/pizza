import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ProductType} from '../../../../types/product.type';
import {ProductService} from '../../../shared/services/product';
import {CartService} from '../../../shared/services/cart';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  standalone: false,
  styleUrl: './products.scss'
})
export class Products implements OnInit {

  public products: ProductType[] | undefined = [];

  public loading : boolean = false;


  constructor(private productService: ProductService, private cartService:CartService,
         private router: Router, private http: HttpClient, private  cdr:ChangeDetectorRef) {
  }

  ngOnInit() {
    // this.products = this.productService.getProducts();

    this.loading = true;

    this.productService.getProducts()
      .pipe(
        tap( () => {
          this.loading = false;
        })
      )
      .subscribe(  {
         next: (data) =>  {
           this.loading = false;
           this.products = data;
           this.cdr.markForCheck();
           },
         error: (error)=> {
           console.log(error);
           this.router.navigate(['/']);
         },
      })
    // this.http.get<{data:ProductType[]}>('http://testologia.site/piz-zas?extraField=1')
    //   .pipe(
    //     tap( (result)=> {
    //       console.log(result);
    //     }),
    //     map( (result) =>  (result.data)),
    //     // catchError((error) => {
    //     //   throw new Error('omg');
    //     //   return of([
    //     //       {
    //     //         id:1,
    //     //         image:'./images/products/product1.png',
    //     //         title: 'Мясная Делюкс',
    //     //         description: 'Пепперони, лук, бекон, томатная паста, колбаски, перец, грибы, соус чили, ананасы',
    //     //         datetime: '2022-08-25 15:30:00'
    //     //       },
    //     //       {
    //     //         id:2,
    //     //         image:'./images/products/product2.png',
    //     //         title: 'Морская Премиум',
    //     //         description: 'Перец, сыр, креветки, кальмары, мидии, лосось',
    //     //         datetime: '2022-09-06 16:12:05'
    //     //       },
    //     //   ])
    //     // }),
    //     retry(3),
    //   )
    //   .subscribe(  {
    //      next: (data) =>  {this.products = data;},
    //      error: (error)=> {
    //        console.log(error);
    //        this.router.navigate(['/']);
    //      },
    //   })
    //   //   (data ) => {
    //   //     this.products =data;
    //   // })
    //
    //
    // // this.http.get('http://testologia.site/pizzas?extraField=1')
    // //   .subscribe( (data:any ) => {
    // //       this.products =data.data;
    // //   })
  }


  public addToCart(title:string):void {
    this.cartService.product = title;
    this.router.navigate(['/order'],{queryParams:{product:title}});
    // this.router.navigate(['/order',{product-card:title}]);
    // this.scrollTo(target);
    // this.formValues.productTitle=product-card;
    // this.cartService.addToCart();
  }

  // public scrollTo(target:HTMLElement):void {
  //   target.scrollIntoView({behavior: "smooth"});
  // }

  test_tt() {

  }

}
