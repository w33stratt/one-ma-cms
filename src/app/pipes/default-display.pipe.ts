import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'defaultDisplay',
})
export class DefaultDisplayPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    if (!value) {
      if (typeof value === 'number') {
        return value;
      } else {
        return '-';
      }
    }
    return value;
  }
}
