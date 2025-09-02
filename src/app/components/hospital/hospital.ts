import { Component } from '@angular/core';
import { Combined } from '../../services/combined';

@Component({
  selector: 'hospital',
  standalone: false,
  templateUrl: './hospital.html',
  styleUrl: './hospital.css',
})
export class Hospital {
  total: number;

  constructor(combinedService: Combined) {
    this.total = combinedService.getCombined();
  }
}
