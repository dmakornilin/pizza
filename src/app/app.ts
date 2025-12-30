import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ProductService} from './shared/services/product';
import {RouterModule, RouterOutlet} from '@angular/router';
import {CartService} from './shared/services/cart';
import {HttpClient} from '@angular/common/http';
import {SharedModule} from './shared/shared-module';
import {environment} from '../environments/environment';


@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterModule, SharedModule],
  templateUrl: './app.html',
  providers: [ProductService],
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {

  // private observable:Observable<number>;
  // private promise: Promise<string>;
  // private subject:Subject<number>;


  constructor(private cartService: CartService, private http: HttpClient) {
    // let nn:number = 0;

    // this.subject = new Subject<number>();
    //
    // const ints_1 =setInterval(() =>{
    //   this.subject.next(nn++);
    // },1000);
    //
    // setTimeout (() =>{
    //   clearInterval(ints_1);
    //   this.subject.complete();
    // },6000);
    //
    //
    // // const arr=[1,2,3,4,5];
    // // const obs = from(arr);
    // this.observable=from([1,2,3,4,5]) ;

    // this.observable= new Observable(observer => {
    //
    //   const int1=setInterval(() => {
    //     nn++;
    //     observer.next('hello '+nn.toString());
    //   }, 1000);
    //
    //   const int2=setInterval(() => {
    //     observer.next('world'+nn.toString());
    //   }, 3000);
    //
    //   setTimeout(()=>{
    //     observer.unsubscribe();
    //   }, 8000);
    //
    //   return {
    //     unsubscribe() {
    //       clearInterval(int1);
    //       clearInterval(int2);
    //     }
    //   }
    // });

    // this.promise = new Promise<string>((resolve, reject) => {
    //   setTimeout(() => {
    //     resolve('hello Promisse');
    //   },3000)
    // });
  }

  ngOnDestroy() {
    // this.subject.unsubscribe();

  }

  ngOnInit() {
    console.log(environment);

    // this.observable
    //   .pipe(
    //     map((nmb:number) => {return 'Счетчик='+nmb.toString()})
    //   )
    //
    //   .subscribe(param => {
    //   console.log('app map =',param);
    // });

    // this.promise.then(result => {
    //   console.log(result);
    // })

    // this.subject
    //   .pipe(
    //     map((nmb:number) => {return 'Счетчик='+(nmb*10).toString()})
    //   )
    //   .subscribe(param => {
    //     console.log('app map =', param);
    //   });


  }

}
