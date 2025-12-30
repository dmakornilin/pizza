import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Header} from './layout/header/header';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {Footer} from './layout/footer/footer';
import {IsChicken} from './directives/is-chicken';
import {CoolInput} from './directives/cool-input';
import {ChickenProductsPipe} from './pipes/chicken-products-pipe';
import {ChikenDescrptionPipe} from './pipes/chiken-descrption-pipe';
import {Popup} from './components/popup/popup';



@NgModule({
  declarations: [ CoolInput, IsChicken, ChickenProductsPipe, ChikenDescrptionPipe],
  exports: [
    CoolInput,  IsChicken, ChickenProductsPipe, ChikenDescrptionPipe
  ],
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    Popup
  ]
})
export class SharedModule { }
