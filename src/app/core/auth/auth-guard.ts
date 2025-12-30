import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  GuardResult,
  MaybeAsync,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import {AuthService} from './auth';

@Injectable({
  providedIn: 'root'
})

export class AuthGuard implements CanActivate {
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): MaybeAsync<GuardResult> {

    if (this.authSrv.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(['/']);
      return false;
    }
    // return true;
    // return false;
  }

  constructor(private authSrv:AuthService, private router: Router ) {
  }

}
