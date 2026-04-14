import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputErrorMessage } from "../../../shared/components/forms/input-error-message/input-error-message";
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'reactive-switches-pages',
  imports: [JsonPipe, ReactiveFormsModule, InputErrorMessage],
  templateUrl: './switches-pages.html',
})
export class SwitchesPages {

  private fb = inject(FormBuilder);
  public formUtils = FormUtils;

  public myForm = this.fb.group({
    // gender: [null, Validators.required], esto es válido también
    gender: ['M', Validators.required],
    wantsNotifications: [true],
    termsAndConditions: [false, Validators.requiredTrue],
  });

  public onSubmit() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }
    console.log(this.myForm.value);
  }
}
