import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { filter, switchMap, tap } from 'rxjs';
import { CountryService } from '../../services/country-service';
import { Country } from '../../interfaces/country';

@Component({
  selector: 'country-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './country-page.html',
})
export class CountryPage {

  public countriesService = inject(CountryService);
  private fb = inject(FormBuilder);

  public regions = this.countriesService.regions;
  public countriesByRegion = signal<Country[]>([]);
  public borders = signal<Country[]>([]);

  public myForm = this.fb.group({
    region: ['', Validators.required],
    country: ['', Validators.required],
    border: ['', Validators.required],
  });

  public onFormChanged = effect((onCleanup) => {
    const regionSubscription = this.onRegionChanged();
    const countrySubscription = this.onCountryChanged();
    onCleanup(() => {
      regionSubscription.unsubscribe();
      countrySubscription.unsubscribe();
    });
  });


  public onRegionChanged() {
    return this.myForm.get('region')!.valueChanges
      .pipe(
        tap((region) => {
          //console.log(region);
          this.myForm.get('country')!.setValue('');
          this.myForm.get('border')!.setValue('');
        }),
        tap(() => {
          this.countriesByRegion.set([]);
          this.borders.set([]);
        }),
        // Cambia un subscribe por otro (el del formulario por el del servicio en este caso)
        switchMap((region) => this.countriesService.getCountriesByRegion(region!)),
      ).subscribe(countries => {
        this.countriesByRegion.set(countries);
      });
  }

  public onCountryChanged() {
    return this.myForm.get('country')!.valueChanges
      .pipe(
        tap(() => {
          this.myForm.get('border')!.setValue('');
        }),
        tap(() => {
          this.borders.set([]);
        }),
        filter((alphaCode) => alphaCode!.length > 0),
        switchMap((alphaCode) => this.countriesService.getCountryByAlphaCode(alphaCode!)),
        switchMap((country) => this.countriesService.getCountryNamesByCodes(country.borders)),
      ).subscribe(countries => {
        console.log(countries);
        this.borders.set(countries);
      });
  }
}
