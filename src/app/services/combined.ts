import { Injectable } from '@angular/core';
import { Doctors } from './doctors';
import { Patients } from './patients';

@Injectable({
  providedIn: 'root',
})
export class Combined {
  sum: number;
  constructor(doctorsService: Doctors, patientsService: Patients) {
    this.sum =
      doctorsService.getDoctorsCount() + patientsService.getPatientsCount();
  }
  getCombined(): number {
    return this.sum;
  }
}
