import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";

async function sleep() {
    return new Promise(resolve => setTimeout(resolve, 2500));
}

export class FormUtils {

    static namePattern = '([a-zA-Z]+) ([a-zA-Z]+)';
    static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
    static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';

    static isValidForm(form: FormGroup): boolean | null {
        return form.invalid && form.touched || form.dirty;
    }

    static getFormError(form: FormGroup): string | null {
        if (!this.isValidForm(form)) return null;

        return this.getValidationErrors(form, null);
    }

    static isValidField(form: FormGroup, fieldName: string): boolean | null {
        return form.controls[fieldName].errors && form.controls[fieldName].touched;
    }

    static getFieldError(form: FormGroup, fieldName: string): string | null {
        if (!form.controls[fieldName].errors) return null;

        const errors = form.controls[fieldName].errors;

        return this.getValidationErrors(errors, fieldName);
    }

    static isValidFieldInArray(formArray: FormArray, index: number): boolean | null {
        return formArray.controls[index].errors && formArray.controls[index].touched;
    }

    static getFieldErrorInArray(formArray: FormArray, index: number): string | null {
        if (!formArray.controls[index].errors) return null;

        const errors = formArray.controls[index].errors;
        return this.getValidationErrors(errors);
    }

    private static getValidationErrors(errors: ValidationErrors, fieldName: string | null = null): string | null {
        if (errors['required']) return 'Este campo es requerido';
        if (errors['minlength']) return `Debe de tener al menos ${errors['minlength'].requiredLength} caracteres`;
        if (errors['min']) return `Debe de ser mayor a ${errors['min'].min}`;
        if (errors['email']) return `Debe de ser un email válido`;

        if (errors['passwordsNotEqual']) return 'Las contraseñas no coinciden';

        if (errors['emailTaken']) return 'El email ya está registrado';

        if (errors['notPermittedUser']) return 'Usuario no permitido';

        if (errors['pattern']) {
            // Otra forma de acceder a errores específicos
            // if (errors['parttern'].requiredPattern == FormUtils.namePattern)...

            if (!fieldName) return 'Valor no válido';

            switch (fieldName) {
                case 'name':
                    return 'Debe de ser un nombre y apellido';
                case 'username':
                    return 'Debe de ser un username válido';
                case 'email':
                    return 'Debe de ser un email válido';
                default:
                    return 'Valor no válido en ' + fieldName;
            }

        }

        return 'Valor no válido';
    }

    // static isFieldOneEqualFieldTwo(field1: string, field2: string) {
    //     return (form: AbstractControl) => {
    //         const value1 = form.get(field1)?.value;
    //         const value2 = form.get(field2)?.value;
    //         return value1 === value2 ? null : { passwordsNotEqual: true };
    //     }
    // }

    static isFieldOneEqualFieldTwo(field1: string, field2: string) {
        return (form: AbstractControl) => {
            const value1 = form.get(field1)?.value;
            const value2 = form.get(field2)?.value;

            const control = form.get(field2);

            if (value1 !== value2) {
                control?.setErrors({ ...control.errors, passwordsNotEqual: true });
                return { passwordsNotEqual: true };
            }

            if (control?.errors) {
                delete control.errors['passwordsNotEqual'];
                if (Object.keys(control.errors).length === 0) {
                    control.setErrors(null);
                }
            }

            return null;
        };
    }

    static async checkingServerResponse(control: AbstractControl): Promise<ValidationErrors | null> {
        await sleep();

        const formValue = control.value;

        if (formValue === 'hola@mundo.com') {
            return { emailTaken: true };
        }

        return null;

    }

    static notPermittedUser(control: AbstractControl): ValidationErrors | null {
        const value = control.value.toLowerCase();

        const usernames = ['admin', 'strider', 'wolverine'];

        if (usernames.includes(value)) {
            return { notPermittedUser: true };
        }

        return null;
    }
}