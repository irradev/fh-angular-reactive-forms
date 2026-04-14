

// To parse this data:
//
//   import { Convert } from "./file";
//
//   const country = Convert.toCountry(json);
//
// These functions will throw an error if the JSON doesn't
// match the expected interface, even if the JSON is valid.

export interface Country {
    name: Name;
    cca3: string;
    borders: string[];
}

export interface Name {
    common: string;
    official: string;
    nativeName: { [key: string]: NativeName };
}

export interface NativeName {
    official: string;
    common: string;
}
