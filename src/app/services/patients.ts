import { Injectable } from '@angular/core';
import { IPatient } from '../interfaces/ipatient';
@Injectable({
  providedIn: 'root',
})
export class Patients {
  private patients: IPatient[] = [
    { name: 'patient1', illness: 'ill1' },
    { name: 'patient2', illness: 'ill2' },
    { name: 'patient3', illness: 'ill3' },
    { name: 'patient4', illness: 'ill4' },
    { name: 'patient5', illness: 'ill5' },
  ];

  constructor() {}
  getPatients(): IPatient[] {
    return this.patients;
  }
  getPatientsCount() {
    return this.patients.length;
  }
}
