import {Component, ElementRef, Input, TemplateRef, ViewChild} from '@angular/core';
import {NgbInputDatepicker, NgbModal} from '@ng-bootstrap/ng-bootstrap';



@Component({
  selector: 'app-popup',
  imports: [
    NgbInputDatepicker
  ],
  templateUrl: './popup.html',
})
export class Popup {
  // activeModal = inject(NgbActiveModal);
   @Input() data:string='';

  @ViewChild('popup') popup!: TemplateRef<ElementRef>;

  constructor(private modalService: NgbModal) {
  }

  open():void {
    this.modalService.open(this.popup);
  }
}
