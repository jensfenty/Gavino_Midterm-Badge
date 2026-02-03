import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'truncate', standalone: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit: number = 100, trail: string = '…'): string {
    if (!value) return '';
    const str = String(value);
    return str.length > limit ? str.slice(0, Math.max(0, limit)).trimEnd() + trail : str;
  }
}
