import {Directive, Input, OnInit, TemplateRef, ViewContainerRef} from '@angular/core';

@Directive({
  standalone: false,
  selector: '[isChicken]'
})
export class IsChicken implements OnInit {

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {
  }

  // @Input('isChicken')
  // set isChck(description:string) {
  //   // console.log(description);
  //   if (description.toLowerCase().includes('кур')) {
  //     this.viewContainer.createEmbeddedView(this.templateRef);
  //     // this.hasView
  //   } else
  //     this.viewContainer.clear();
  // }
  @Input() isChicken: string = ''


  ngOnInit() {
    if (this.isChicken.toLowerCase().includes('кур')) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      // this.hasView
    } else
      this.viewContainer.clear();
  }
}
