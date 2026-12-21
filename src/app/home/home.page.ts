
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  leafOutline,
  mapOutline,
  locationOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonIcon
  ],
})
export class HomePage implements OnInit, OnDestroy {

  private splashTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private router: Router) {
    addIcons({
      leafOutline,
      mapOutline,
      locationOutline
    });
  }

  ngOnInit() {
    this.splashTimer = setTimeout(() => {
      this.router.navigateByUrl('/login');
    }, 3000);
  }

  ngOnDestroy() {
    if (this.splashTimer) {
      clearTimeout(this.splashTimer);
    }
  }
}
