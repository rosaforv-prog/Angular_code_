import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingStar',
  standalone: true
})
export class RatingStarPipe implements PipeTransform {
  transform(rating: number): string {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let result = '★'.repeat(fullStars);
    if (halfStar) result += '½';
    result += '☆'.repeat(5 - Math.ceil(rating));
    return result;
  }
}