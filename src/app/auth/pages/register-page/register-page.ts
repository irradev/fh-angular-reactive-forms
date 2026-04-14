import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';
import { InputErrorMessage } from '../../../shared/components/forms/input-error-message/input-error-message';

@Component({
  selector: 'auth-register-page',
  imports: [JsonPipe, ReactiveFormsModule, InputErrorMessage],
  templateUrl: './register-page.html',
})
export class RegisterPage {

  public formUtils = FormUtils;
  public fb = inject(FormBuilder);
  public myForm = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(FormUtils.namePattern)]],
    email: ['', [Validators.required, Validators.pattern(FormUtils.emailPattern)], [FormUtils.checkingServerResponse]],
    username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(FormUtils.notOnlySpacesPattern), FormUtils.notPermittedUser]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    password2: ['', [Validators.required, Validators.minLength(6)]],

  }, {
    validators: [
      FormUtils.isFieldOneEqualFieldTwo('password', 'password2')
    ]
  });



  onSubmit() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }
    console.log(this.myForm.value);
  }
}
