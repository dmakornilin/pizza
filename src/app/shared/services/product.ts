import {Injectable, OnInit} from '@angular/core';
import {ProductType} from '../../../types/product.type';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {environment} from '../../../environments/environment';

@Injectable()
export class ProductService implements OnInit {
  // private http: HttpClient | null;

git ini
  // private products: ProductType[] = [];
  //   [
  //   {
  //     id:1,
  //     image:'product1.png',
  //     title: 'Мясная Делюкс',
  //     description: 'Пепперони, лук, бекон, томатная паста, колбаски, перец, грибы, соус чили, ананасы',
  //     datetime: '2022-08-25 15:30:00'
  //   },
  //   {
  //     id:2,
  //     image:'product2.png',
  //     title: 'Морская Премиум',
  //     description: 'Перец, сыр, креветки, кальмары, мидии, лосось',
  //     datetime: '2022-09-06 16:12:05'
  //   },
  //   {
  //     id:3,
  //     image:'product3.png',
  //     title: 'Бекон и Сосиски',
  //     description: 'Бекон, сыр, сосиски, ананас, томатная паста',
  //     datetime: '2024-11-24 11:11:12'
  //   },
  //   {
  //     id:4,
  //     image:'product4.png',
  //     title: 'Куриная Делюкс',
  //     description: 'Курица, ананас, сыр Пепперони, соус для пиццы, томатная паста',
  //     datetime: '2025-12-14 08:14:24'
  //   },
  //   {
  //     id:5,
  //     image:'product5.png',
  //     title: 'Барбекю Премиум',
  //     description: 'Свинина BBQ, соус Барбкею, сыр, курица, соус для пиццы, соус чили',
  //     datetime: '2025-03-15 07:55:33'
  //   },
  //   {
  //     id:6,
  //     image:'product6.png',
  //     title: 'Пепперони Дабл',
  //     description: 'Пепперони, сыр, колбаса 2 видов: обжаренная и вареная',
  //     datetime: '2025-02-11 12:26:44'
  //   },
  //   {
  //     id:7,
  //     image:'product7.png',
  //     title: 'Куриное трио',
  //     description: 'Жареная курица, Тушеная курица, Куриные наггетсы, перец, сыр, грибы, соус для пицы',
  //     datetime: '2021-04-22 14:33:18'
  //   },
  //   {
  //     id:8,
  //     image:'product8.png',
  //     title: 'Сырная',
  //     description: 'Сыр Джюгас, Сыр с плесенью, Сыр Моцарелла, Сыр секретный',
  //     datetime: '2021-07-30 19:20:31'
  //   },
  // ];

  constructor(private router: Router, private http: HttpClient) {

  }

  ngOnInit() {
  }


  getProducts(): Observable<ProductType[]>  {
    // if (this.http) {
      return this.http.get<ProductType[]>(environment.apiUrl + 'pizzas');
      // return this.http.get<ProductType[]>('https://testologia.site/pizzas');

    // }   else { return null  }
    // let params = new HttpParams();
    // params=params.set('extraField','1');
    // return this.http.get<{data:ProductType[]}>('http://testologia.site/pizzas',
    //   {
    //     params:params,
    //     observe: 'response',
    //     // // responseType: 'json'
    //     // headers: new HttpHeaders({
    //     //   // 'Content-Type': 'application/json',
    //     //   Authorization: 'auth-token'
    //     // })
    //   })
    //   .pipe(
    //     tap( (result)=> {
    //             console.log(result);
    //           }),
    //     map( (result) =>
    //        (result.body ? result.body.data : [])),
    //   );
    // ajax
    // return this.products;
  }

  getProduct(id: number): Observable<ProductType> {
    // if (this.http) {
      return this.http.get<ProductType>(environment.apiUrl +  `pizzas?id=${id}`);
      // return this.http.get<ProductType>(`https://testologia.site/pizzas?id=${id}`);
    // }   else { return null  }
    // return this.products.find(item => item.id === id);
  }


  createOrder(data: {product: string, address: string, phone:string}): Observable<{success: boolean, message?: string }> |null {
    if (this.http) {
      return this.http.post<{ success: boolean, message?: string }>(environment.apiUrl +  `order-pizza`, data);
    } else return null;
  }
}
