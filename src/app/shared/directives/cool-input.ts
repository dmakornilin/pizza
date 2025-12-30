import {Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2} from '@angular/core';

@Directive({
  standalone: false,
  selector: '[coolInput]'
})
export class CoolInput implements OnInit {
  @Input() coolInputDefaultBgColor: string ='white';
  @Input() coolFocusDefaultBgColor: string ='orange';

  constructor(private el: ElementRef,
              private rend: Renderer2) {
    // console.log('coolInput', el.nativeElement);
  }

  @HostListener('focus')
  onFocus() {
    // this.rend.setStyle(this.el.nativeElement,'backgroundColor','orange');
    this.changeElementBgColor(this.coolFocusDefaultBgColor);
    this._isOnFocus = true;
  }

  @HostListener('blur')
  onBlur() {
    // this.changeElementBgColor('white');
    this.changeElementBgColor(this.coolInputDefaultBgColor);
    this._isOnFocus = false;
  }

  private _bgColor:string='';
  @HostBinding('style.backgroundColor')
  get getBgColor() {return this._bgColor}

  private _isOnFocus: boolean = false;
  @HostBinding('class.isOnFocus')
  get isOnFocus() {return this._isOnFocus;}


  @HostListener('click', ['$event'])
  onClick(evn:PointerEvent) {
    console.log(evn.target);
      console.log('bgcolor');
    console.log(this._bgColor);
  }

  ngOnInit() {
    // this.rend.setStyle(this.el.nativeElement,'backgroundColor','yellow');
    this.changeElementBgColor(this.coolInputDefaultBgColor);
    this.rend.setAttribute(this.el.nativeElement,'placeholder', this.el.nativeElement.getAttribute('placeholder') + '*');
    // this.el.nativeElement.style.backgroundColor ='aqua';
    // const  text=this.rend.createElement('span');
    // this.rend.setProperty(text,'innerText','=Обязательно для заполнения');
    // this.rend.setStyle(text,'color','red');
    //
    // this.rend.insertBefore(this.el.nativeElement.parentElement, text, this.rend.nextSibling(this.el.nativeElement));
  }


  changeElementBgColor(color:string){
    this._bgColor = color;
    // this.rend.setStyle(this.el.nativeElement,'backgroundColor',color);

  }
}
