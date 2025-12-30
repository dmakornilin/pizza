import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: false,
  name: 'chikenDescrption'
})
export class ChikenDescrptionPipe implements PipeTransform {

  transform(value: string): string {
    return value.replace(/([Кк]ур(?:иц|ин|о)[а-я]+)/g, (match:string) => {
      return match.toUpperCase();
    } );
  }

  //  ([Кк]ур(?:иц|ин|о)[а-я]+)

}
