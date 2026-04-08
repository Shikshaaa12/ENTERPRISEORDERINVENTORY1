import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '../../services/language.service';
 
@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {
  constructor(private languageService: LanguageService) {}
 
  transform(value: string): string {
    if (!value) {
      return '';
    }
    return this.languageService.t(value);
  }
}
 