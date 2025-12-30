import { Component } from '@angular/core';
import {CartService} from '../../services/cart';

@Component({
  selector: 'footer-component',
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  constructor(public cartService: CartService) {
  }
}
