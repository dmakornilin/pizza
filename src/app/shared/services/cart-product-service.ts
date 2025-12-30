import { Injectable } from '@angular/core';

@Injectable()
export class CartProductService {
  public count:number = 0;

  // constructor(public cartService:CartService) { }

  addToCart():void{
    this.count++;
  }

}
