import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule} from '@angular/forms';
import {passwordMatchValidator} from '../../../utils/passwordValidator';

@Component({
  selector: 'app-register',

  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  constructor(private formBuilder: FormBuilder){
    this.registerForm = this.formBuilder.group({
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
      },
      {
        validators: passwordMatchValidator
      });
  }

  registerSubmit(){
    if(this.registerForm.valid){
      console.log('Success' + this.registerForm.value);
      console.log('Success' + JSON.stringify(this.registerForm.value));
    }else{
      console.log('Error' + this.registerForm.errors);
      this.printErrors();
    }

  }

  printErrors(){
    const controls = this.registerForm.controls;
    for (const controlName in controls) {
      const control = controls[controlName];
      if(control.invalid && control.touched){
        const errors = control.errors;
        if(errors){
          console.log(`${controlName} has the following errors:`);
          for(const error in errors){
            console.log(`- ${error} : ${JSON.stringify(errors[error])}`);
          }
        }
      }
    }
  }
}
