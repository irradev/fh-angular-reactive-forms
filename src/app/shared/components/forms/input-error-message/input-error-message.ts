import { Component, input } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { FormUtils } from '../../../../utils/form-utils';

@Component({
  selector: 'shared-input-error-message',
  templateUrl: './input-error-message.html',
})
export class InputErrorMessage {

  public formUtils = FormUtils;
  public form = input.required<FormGroup>();
  public arrayFieldName = input<string | null>(null);
  public fieldName = input<string | null>(null);
  public index = input<number | null>(null);
  public customErrorMessage = input<string | null>(null);

  get fieldArray(): FormArray | null {
    const form = this.form();
    const name = this.arrayFieldName();

    if (!form || !name) return null;

    return form.get(name) as FormArray;
  }
}
