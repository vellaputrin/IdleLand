
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonInput,
  IonButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  leafOutline,
  mailOutline,
  arrowBackOutline,
  lockOpenOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonIcon,
    IonInput,
    IonButton
  ],
})
export class ForgotPasswordPage {

  constructor() {
    addIcons({
      leafOutline,
      mailOutline,
      arrowBackOutline,
      lockOpenOutline
    });
  }

}
