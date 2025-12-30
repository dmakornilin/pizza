import { Component } from '@angular/core';
import {Footer} from '../shared/layout/footer/footer';
import {Header} from '../shared/layout/header/header';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [
    Footer,
    Header,
    RouterOutlet
  ],
  templateUrl: './layout.html',
})
export class Layout {

}
