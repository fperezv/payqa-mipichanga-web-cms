import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
  name: 'amount'
})
export class AmountPipe implements PipeTransform {

  transform(value: number, digits: number = 2): any {
    return value.toFixed(digits);
  }

}
