import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
selector: 'app-user-detail',
standalone: true,
imports: [CommonModule, RouterLink, CardModule, ButtonModule],
templateUrl: './user-detail.component.html',
styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit {
@Input() id!: string;

user: any = null;
notFound: boolean = false;

ngOnInit(): void {
// Këtu do të shtojmë thirrjen për të marrë të dhënat e përdoruesit sipas ID-së
console.log('ID e përdoruesit:', this.id);
}
}
