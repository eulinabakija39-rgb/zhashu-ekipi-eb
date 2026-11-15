import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';

@Component({
selector: 'app-registration-form',
standalone: true,
imports: [
CommonModule,
ReactiveFormsModule,
RouterLink,
InputTextModule,
ButtonModule,
MessageModule
],
templateUrl: './registration-form.component.html',
styleUrls: ['./registration-form.component.scss']
})
export class RegistrationFormComponent {
private fb = inject(FormBuilder);
private router = inject(Router);

registrationForm: FormGroup = this.fb.group({
name: ['', Validators.required],
email: ['', [Validators.required, Validators.email]]
});

saving: boolean = false;
errorMessage: string = '';

onSubmit() {
if (this.registrationForm.valid) {
this.saving = true;
// Këtu do të shtojmë thirrjen HTTP te backend-i (porti 3000)
console.log('Të dhënat e regjistrimit:', this.registrationForm.value);

setTimeout(() => {
this.saving = false;
this.router.navigate(['/registrations']);
}, 1000);
} else {
this.registrationForm.markAllAsTouched();
}
}

isInvalid(field: string): boolean {
const control = this.registrationForm.get(field);
return !!(control && control.invalid && control.touched);
}
}
