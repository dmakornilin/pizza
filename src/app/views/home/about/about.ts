import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  signal,
  TemplateRef,
  ViewChild,
  WritableSignal
} from '@angular/core';
import {ModalDismissReasons, NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {Popup} from '../../../shared/components/popup/popup';


@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
  standalone: false
})

export class About implements OnInit, AfterViewInit {
  closeResult: WritableSignal<string> = signal('');

  // @ViewChild('content') popup!: TemplateRef<ElementRef>;

  @ViewChild(Popup) private popup!: Popup;

  constructor(private modalService: NgbModal) {
  }

  ngAfterViewInit() {
    // const modalRef = this.modalService.open(Popup);
    // modalRef.componentInstance.data='Проверка';
    this.popup.open();

    // this.modalService.open(this.popup);
  }

  ngOnInit() {
    // const modalRef = this.modalService.open(Popup);
    // modalRef.componentInstance.data='Проверка';
    // modalRef.componentInstance.name = 'World';
    // console.log(this.popup);

   // if (this.popup) {
   //   this.modalService.open(this.popup, { });
   // }

    // this.modalService.open(content, { });
  }

  // open(content: TemplateRef<any>) {
  //
  //   this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then(
  //     (result) => {
  //       this.closeResult.set(`Closed with: ${result}`);
  //     },
  //     (reason) => {
  //       this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
  //     },
  //   );
  // }

  // private getDismissReason(reason: any): string {
  //   switch (reason) {
  //     case ModalDismissReasons.ESC:
  //       return 'by pressing ESC';
  //     case ModalDismissReasons.BACKDROP_CLICK:
  //       return 'by clicking on a backdrop';
  //     default:
  //       return `with: ${reason}`;
  //   }
  // }

}
