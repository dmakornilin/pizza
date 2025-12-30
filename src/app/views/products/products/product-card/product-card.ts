import {
  Component,
  Input,
  EventEmitter,
  Output,
  ViewChild
} from '@angular/core';
import {ProductType} from '../../../../../types/product.type';
import {CartProductService} from '../../../../shared/services/cart-product-service';
import {Title} from '../title/title';

@Component({
  selector: 'product-card',
  providers: [CartProductService],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  standalone: false
})


export class ProductCardComponent  {
  @Input()
  get product(): ProductType {
    return this._product;
  }

  set product(param: ProductType) {
    this._product = param;
  }


  private _product: ProductType;

  @Input('ppNum') productNumber: number;
  @Output('ppChoice') productChoice = new EventEmitter();

  @ViewChild(Title)
  private titleComponent!: Title;


  constructor(public prodService: CartProductService) {
    this.productNumber = 0;
    this._product = {id:0,image: '', title: '', description: '', datetime:''}
  }

  setProductChoice() {
    this.productChoice.emit(this.titleComponent.toUpper());
    this.prodService.addToCart();
  }

  test_prd() {
    console.log('Поймал');
    console.log(this._product);
  }


}
