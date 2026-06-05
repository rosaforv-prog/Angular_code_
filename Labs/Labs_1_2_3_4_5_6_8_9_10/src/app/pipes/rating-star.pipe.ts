import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingStar',
  standalone: true
})
export class RatingStarPipe implements PipeTransform {
  transform(rating: number): string {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '★'.repeat(full);
    if (half) stars += '½';
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars;
  }
}