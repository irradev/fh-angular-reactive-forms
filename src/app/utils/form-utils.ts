import { FormArray, FormGroup, ValidationErrors } from "@angular/forms";

export class FormUtils {

    static isValidField(form: FormGroup, fieldName: string): boolean | null {
        return form.controls[fieldName].errors && form.controls[fieldName].touched;
    }

    static getFieldError(form: FormGroup, fieldName: string): string | null {
        if (!form.controls[fieldName].errors) return null;

        const errors = form.controls[fieldName].errors;

        return this.getValidationErrors(errors);
    }

    static isValidFieldInArray(formArray: FormArray, index: number): boolean | null {
        return formArray.controls[index].errors && formArray.controls[index].touched;
    }

    static getFieldErrorInArray(formArray: FormArray, index: number): string | null {
        if (!formArray.controls[index].errors) return null;

        const errors = formArray.controls[index].errors;
        return this.getValidationErrors(errors);
    }

    private static getValidationErrors(errors: ValidationErrors): string | null {
        if (errors['required']) return 'Este campo es requerido';
        if (errors['minlength']) return `Debe de tener al menos ${errors['minlength'].requiredLength} caracteres`;
        if (errors['min']) return `Debe de ser mayor a ${errors['min'].min}`;

        return null;
    }
}