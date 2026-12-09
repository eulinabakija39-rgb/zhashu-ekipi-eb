import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  link: string;
  exact?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  /** Njofton prindin (p.sh. për të mbyllur drawer-in në mobile) */
  @Output() navigate = new EventEmitter<void>();

  sections: NavSection[] = [
    {
      title: 'Menyja kryesore',
      items: [
        { label: 'Zbulo eventet', icon: 'pi pi-home', link: '/home' },
        { label: 'Regjistrimet e mia', icon: 'pi pi-list', link: '/registrations' },
      ],
    },
    {
      title: 'Organizatori',
      items: [
        { label: 'Menaxho eventet', icon: 'pi pi-th-large', link: '/events' },
        { label: 'Pjesëmarrësit', icon: 'pi pi-users', link: '/users' },
      ],
    },
  ];
}
