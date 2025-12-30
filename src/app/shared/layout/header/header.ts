import {Component, OnInit} from '@angular/core';
import {CartService} from '../../services/cart';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {AuthService} from '../../../core/auth/auth';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'header-component',
  templateUrl: './header.html',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatButtonModule, MatMenuModule, MatIconModule  ],
  styleUrl: './header.scss'
})
export class Header implements OnInit {
  private loggedState:boolean=false

  get isLogged():boolean {return this.loggedState}

  constructor(public cartService: CartService,private authSrv: AuthService, private router: Router) {
  }

  login(): void {
    this.authSrv.logIn();
  }

  logout(): void {
    this.authSrv.logout();
    this.router.navigate(['/']);
  }

  ngOnInit() {
    this.authSrv.isLogSubject$.subscribe(isLoggedIn => {
      this.loggedState = isLoggedIn;
    });
  }
}
