import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
selector: 'app-registration-list',
standalone: true,
imports: [CommonModule, RouterLink, ButtonModule],
templateUrl: './registration-list.component.html',
styleUrls: ['./registration-list.component.scss']
})
export class RegistrationListComponent {
// Logjika për marrjen e listës së regjistrimeve do të shtohet këtu
}
