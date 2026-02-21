import {FormControl} from '@angular/forms';
export const passwordMatchValidator = (form: FormControl) => {
  const password = form.get('password')?.value;
  const confirmPassword = form.get('confirmPassword')?.value;
  return password === confirmPassword ? null : {notMatch: true};
};
