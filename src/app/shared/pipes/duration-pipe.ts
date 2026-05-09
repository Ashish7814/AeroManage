import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration',
})
export class DurationPipe implements PipeTransform {

  transform(value: any): string {
    if (!value) return '';

    const date = new Date(value);

    let hours = date.getHours();
    let minutes = date.getMinutes();

    // Format (e.g., 09:05)
    const hh = hours < 10 ? '0' + hours : hours;
    const mm = minutes < 10 ? '0' + minutes : minutes;

    return `${hh}:${mm}`;
  }

}
