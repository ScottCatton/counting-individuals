import { Injectable } from '@angular/core';
import { IDoctor } from '../interfaces/idoctor';

@Injectable({
  providedIn: 'root',
})
export class Doctors {
  private doctors: IDoctor[] = [
    { name: 'doc1', specialization: 'spec1' },
    { name: 'doc2', specialization: 'spec2' },
    { name: 'doc3', specialization: 'spec3' },
  ];

  constructor() {}
  getDoctors(): IDoctor[] {
    return this.doctors;
  }
  getDoctorsCount() {
    return this.doctors.length;
  }
}
