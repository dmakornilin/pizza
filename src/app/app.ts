import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgForOf, NgOptimizedImage} from '@angular/common';
import {ProductType} from './types/product.type';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgOptimizedImage, NgForOf, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('pizza');

  public products: ProductType[]=
    [
    {
      image:'product1.png',
      title: 'Мясная Делюкс',
      description: 'Пепперони, лук, бекон, томатная паста, колбаски, перец, грибы, соус чили, ананасы',
    },
    {
      image:'product2.png',
      title: 'Морская Премиум',
      description: 'Перец, сыр, креветки, кальмары, мидии, лосось',
    },
    {
      image:'product3.png',
      title: 'Бекон и Сосиски',
      description: 'Бекон, сыр, сосиски, ананас, томатная паста',
    },
    {
      image:'product4.png',
      title: 'Куриная Делюкс',
      description: 'Курица, ананас, сыр Пепперони, соус для пиццы, томатная паста',
    },
    {
      image:'product5.png',
      title: 'Барбекю Премиум',
      description: 'Свинина BBQ, соус Барбкею, сыр, курица, соус для пиццы, соус чили',
    },
    {
      image:'product6.png',
      title: 'Пепперони Дабл',
      description: 'Пепперони, сыр, колбаса 2 видов: обжаренная и вареная',
    },
    {
      image:'product7.png',
      title: 'Куриное трио',
      description: 'Жареная курица, Тушеная курица, Куриные наггетсы, перец, сыр, грибы, соус для пицы',
    },
    {
      image:'product8.png',
      title: 'Сырная',
      description: 'Сыр Джюгас, Сыр с плесенью, Сыр Моцарелла, Сыр секретный',
    },
  ];

  public formValues ={
    productTitle:'',
    address:'',
    phone:''
  }

   public scrollTo(target:HTMLElement):void {
     target.scrollIntoView({behavior: "smooth"});
   }

   public adToCart(product:ProductType,target:HTMLElement):void {
     this.scrollTo(target);
     this.formValues.productTitle=product.title;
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

     alert('Спасибо за заказ!');
     this.formValues.productTitle ='';
     this.formValues.address ='';
     this.formValues.phone ='';
   }
}
