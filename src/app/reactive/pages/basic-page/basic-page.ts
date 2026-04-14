import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'reactive-basic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './basic-page.html',
})
export class BasicPage {

  // public myForm = new FormGroup({
  //   name: new FormControl('', [] Validadores Sincronos, [] Validadores Asincronos),
  //   price: new FormControl(0),
  //   inStock: new FormControl(0),
  // });

  private fb = inject(FormBuilder);
  public formUtils = FormUtils;
  public myForm: FormGroup = this.fb.group({
    // name: ['valor',  [/** Validadores Sincronos */], [/** Validadores Asíncronos */]],
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: [null, [Validators.required, Validators.min(10)]],
    inStock: [null, [Validators.required, Validators.min(0)]],
  });

  public onSave(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    console.log(this.myForm.value);

    this.myForm.reset();

    // this.myForm.reset({
    //   name: 'default-name',
    //   price: 100,
    //   inStock: 10,
    // });
  }
}
