import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';

@Component({
selector: 'app-navbar',
standalone: true,
imports: [CommonModule, RouterLink, MenubarModule],
templateUrl: './navbar.component.html',
styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
items: MenuItem[] = [
{
label: 'Ballina',
icon: 'pi pi-home',
routerLink: '/home'
},
{
label: 'Eventet',
icon: 'pi pi-calendar',
routerLink: '/events'
},
{
label: 'Regjistrimet',
icon: 'pi pi-list',
routerLink: '/registrations'
},
{
label: 'Përdoruesit',
icon: 'pi pi-users',
routerLink: '/users'
}
];
}