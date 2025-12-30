import {Component, Input} from '@angular/core';

@Component({
  selector: 'custom-title',
  templateUrl: './title.html',
  styleUrl: './title.scss',
  standalone: false
})
export class Title {
  @Input() title: string='';


  toUpper() {
    return this.title.toUpperCase();

  }

  toLower() {
    return this.title.toLowerCase();
  }

}
