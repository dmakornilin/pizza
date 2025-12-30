import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {CartService} from '../../../shared/services/cart';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Subscription} from 'rxjs';
import {ProductService} from '../../../shared/services/product';
import {Popup} from '../../../shared/components/popup/popup';


@Component({
  selector: 'app-order',
  templateUrl: './order.html',
  styleUrl: './order.scss',
  standalone: false
})
export class Order implements OnInit, OnDestroy, AfterViewInit {

  @ViewChild(Popup) private popup!: Popup;

  ngAfterViewInit() {
    this.popup.open();
  }

  public formValues = {
    productTitle: '',
    address: '',
    phone: ''
  }

  private subscription: Subscription | null = null;
  private subscrptionOrder: Subscription | null = null;

  test_unsscrb(){
    this.subscription?.unsubscribe();
  }

   ngOnDestroy() {
    // this.subscription?.unsubscribe();
     this.subscrptionOrder?.unsubscribe();
   }

  ngOnInit() {
    // if (this.cartService.product-card) {
    //   this.formValues.productTitle = this.cartService.product-card;
    // }

    this.subscription = this.activateRoute.queryParams.subscribe(params => {
      if (params['product']) {
        this.formValues.productTitle = params['product'];
      }
    })

    // const productParam=this.activateRoute.snapshot.queryParamMap.get('product');
    //  if (productParam) {
    //    this.formValues.productTitle=productParam;
    //  }
  }

  constructor(private cartService: CartService, private activateRoute: ActivatedRoute, private prodSrv:ProductService) {
  }

  public createOrder(){
    if (!this.formValues.productTitle) {
      alert('Заполните пиццу');
      return;
    }
    if (!this.formValues.address) {
      alert('Заполните адрес');
      return;
    }
    if (!this.formValues.phone) {
      alert('Заполните телефон');
      return;
    }

    // @ts-ignore
    this.subscrptionOrder=this.prodSrv.createOrder( {
       product:this.formValues.productTitle,
       address:this.formValues.address,
       phone:this.formValues.phone
      })
    .subscribe(response => {
      if (response.success && !response.message) {
        alert('Спасибо за заказ!');
        this.formValues.productTitle ='';
        this.formValues.address ='';
        this.formValues.phone ='';
      } else alert('Ошибка!');
    })

    // alert('Спасибо за заказ!');
    // this.formValues.productTitle ='';
    // this.formValues.address ='';
    // this.formValues.phone ='';
  }

}
