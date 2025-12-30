import { Injectable } from '@angular/core';
import {Subject} from 'rxjs';

@Injectable({
  providedIn: 'root',
})


export class AuthService {
  private isLogged: boolean=false;
  public isLogSubject$: Subject<boolean> = new Subject<boolean>();


  get isLog():boolean {return this.isLogged;}

  logIn() {
    this.isLogged = true;
    this.isLogSubject$.next(this.isLogged);
  }

  public logout() {
    this.isLogged = false;
    this.isLogSubject$.next(this.isLogged);
  }

  isLoggedIn():boolean {
    return this.isLogged;
  }

  getToken():string {
    return  'test';
  }


}
