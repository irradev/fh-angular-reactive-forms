import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Country } from "../interfaces/country";


@Injectable({
    providedIn: 'root'
})
export class CountryService {
    private http = inject(HttpClient);
    private baseUrl = 'https://restcountries.com/v3.1';

    private _regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

    get regions(): string[] {
        return [...this._regions];
    }

    getCountriesByRegion(region: string): Observable<Country[]> {
        if (!region) return of([]);

        const url = `${this.baseUrl}/region/${region}?fields=name,cca3,borders`;
        return this.http.get<Country[]>(url);
    }

    getCountryByAlphaCode(alphaCode: string): Observable<Country> {
        if (!alphaCode) return of();

        const url = `${this.baseUrl}/alpha/${alphaCode}?fields=name,cca3,borders`;
        return this.http.get<Country>(url);
    }

    getCountryNamesByCodes(alphaCodes: string[]): Observable<Country[]> {
        if (!alphaCodes || alphaCodes.length === 0) return of([]);

        const url = `${this.baseUrl}/alpha?codes=${alphaCodes.join(',')}&fields=name,cca3`;
        return this.http.get<Country[]>(url);

        /**
         * const countriesRequests: Observable<Country>[] = [];
         * 
         * alphaCodes.forEach(code => {
         *  const request = this.getCountryByAlphaCode(code);
         *  countriesRequests.push(request);
         * });
         * 
         * return combineLatest(countriesRequests);
         * 
         */
    }

}