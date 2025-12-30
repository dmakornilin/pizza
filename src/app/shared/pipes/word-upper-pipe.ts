import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'wordUpper'
})
export class WordUpperPipe implements PipeTransform {

  transform(value: string, wordPartArr:string[]): string {
    let result:string=value;
      // [wordPart1, wordPart2].forEach(item => {
    wordPartArr.forEach(item => {
      result=result.replace(new RegExp('[А-Яа-я]*'+item+'[а-я]*','g'), (match:string) => {
        return match.toUpperCase();
      } );

    })

    return result;
    // return value.replace(new RegExp('[А-Яа-я]*'+wordPart+'[а-я]*','g'), (match:string) => {
    //   return match.toUpperCase();
    // } );
  }

}
