import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';
import { InputErrorMessage } from '../../../shared/components/forms/input-error-message/input-error-message';

@Component({
  selector: 'reactive-dynamic-page',
  imports: [JsonPipe, ReactiveFormsModule, InputErrorMessage],
  templateUrl: './dynamic-page.html',
})
export class DynamicPage {

  private fb = inject(FormBuilder);
  public formUtils = FormUtils;

  public myForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    favoriteGames: this.fb.array(
      [
        ['Metal Gear', Validators.required],
        ['Death Stranding', Validators.required],
      ],
      Validators.minLength(3)
    )
  });

  get favoriteGames() {
    return this.myForm.get('favoriteGames') as FormArray;
  }

  // public newFavoritGame = this.fb.control('', Validators.required);
  public newFavorite = new FormControl('', Validators.required);

  public onAddToFavorites(): void {
    if (this.newFavorite.invalid) return;

    const game = this.newFavorite.value;
    this.favoriteGames.push(this.fb.control(game, Validators.required));
    this.newFavorite.reset();
  }

  public onDeleteFavorite(index: number): void {
    this.favoriteGames.removeAt(index);
  }

  public onSave(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    console.log(this.myForm.value);
    this.myForm.reset();
  }
}
