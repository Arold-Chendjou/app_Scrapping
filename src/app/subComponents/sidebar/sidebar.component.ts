import { Component } from '@angular/core';
import { Router , NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
   isAuthMenuOpen = false;

  constructor(private router: Router) {
    // Ferme le sous-menu quand la navigation change
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isAuthMenuOpen = false;
      }
    });
  }
}
