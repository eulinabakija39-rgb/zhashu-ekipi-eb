import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';

@Component({
selector: 'app-user-form',
standalone: true,
imports: [
CommonModule,
ReactiveFormsModule,
RouterLink,
InputTextModule,
ButtonModule,
MessageModule
],
templateUrl: './user-form.component.html',
styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent {
private fb = inject(FormBuilder);
private router = inject(Router);

userForm: FormGroup = this.fb.group({
name: ['', Validators.required],
email: ['', [Validators.required, Validators.email]]
});

saving: boolean = false;
errorMessage: string = '';

onSubmit() {
if (this.userForm.valid) {
this.saving = true;
console.log('Të dhënat e përdoruesit:', this.userForm.value);

setTimeout(() => {
this.saving = false;
this.router.navigate(['/users']);
}, 1000);
} else {
this.userForm.markAllAsTouched();
}
}

isInvalid(field: string): boolean {
const control = this.userForm.get(field);
return !!(control && control.invalid && control.touched);
}
}