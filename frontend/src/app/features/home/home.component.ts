import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CardModule, ButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  modulet = [
    { titulli: 'Eventet Universitare', ikona: 'pi pi-calendar', link: '/events', pershkrimi: 'Shfaq dhe menaxho të gjitha eventet akademike' },
    { titulli: 'Regjistrimet', ikona: 'pi pi-plus', link: '/registrations', pershkrimi: 'Menaxho regjistrimet e studentëve në evente' },
    { titulli: 'Përdoruesit', ikona: 'pi pi-id-users', link: '/users', pershkrimi: 'Lista e përdoruesve dhe studentëve' },
  ];
}
