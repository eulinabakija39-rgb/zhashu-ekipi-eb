import { Component, EventEmitter, Output, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth.service';

interface NavItem {
  label: string;
  icon: string;
  link: string;
  exact?: boolean;
}

interface NavSection {
  title: string;
  onlyOrganizator?: boolean;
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
  @Output() navigate = new EventEmitter<void>();

  private auth = inject(AuthService);

  private allSections: NavSection[] = [
    {
      title: 'Menyja kryesore',
      items: [
        { label: 'Zbulo eventet', icon: 'pi pi-home', link: '/home' },
        { label: 'Regjistrimet e mia', icon: 'pi pi-list', link: '/registrations' },
      ],
    },
    {
      title: 'Organizatori',
      onlyOrganizator: true,
      items: [
        { label: 'Menaxho eventet', icon: 'pi pi-th-large', link: '/events' },
        { label: 'Pjesëmarrësit', icon: 'pi pi-users', link: '/users' },
      ],
    },
  ];

  get sections(): NavSection[] {
    const organizator = this.auth.currentUser()?.roli?.toLowerCase() === 'organizator';
    return this.allSections
      .filter((s) => organizator || !s.onlyOrganizator)
      .map((s) => ({
        ...s,
        items: s.items.filter((i) => !organizator || i.link !== '/registrations'),
      }));
  }
}