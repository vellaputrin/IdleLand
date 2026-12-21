import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-analisis-detail',
  templateUrl: './analisis-detail.page.html',
  styleUrls: ['./analisis-detail.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class AnalisisDetailPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
