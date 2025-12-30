import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {RouterLink} from "@angular/router";
import {Observable, Subscription} from 'rxjs';

@Component({
  selector: 'app-main-pizza',
  templateUrl: './main-pizza.html',
  styleUrl: './main-pizza.scss',
  standalone: false
})
export class MainPizza  implements OnInit {
  private obs: Observable<string>;
  private subscription: Subscription | null = null;


  constructor() {
    let ii: number = 0;
    this.obs = new Observable<string>(observer => {

      const int1 =setInterval(() => {
        ii++;
        observer.next('Счетчик '+ii.toString());
      }, 1000);
      const int2 =setInterval(() => {
        observer.complete();
      }, 4000);
      const int3=setInterval(() => {
        observer.unsubscribe();
      }, 8000);
      const int4=setInterval(() => {
        observer.error('ошибка');
      }, 10000);

      return {
        unsubscribe() {
          clearInterval(int1);
          clearInterval(int2);
          clearInterval(int3);
          clearInterval(int4);
        }
      }

    });
  }

  ngOnInit() {


 this.obs.subscribe(
      {
        next: (val) => {console.log('sucscriber1 ', val); },
        complete: () => {console.log('завершено'); },
        error: (val) => {console.log('ошибка ', val); }
        // unsubscribe:() => {console.log('отписался'); }
      })
  }
  // public scrollTo(target:HTMLElement):void {
  //   target.scrollIntoView({behavior: "smooth"});
  // }

  test() {
    // this.obs.subscribe((val) => {
    //   console.log(val);
    // })
  }

}
