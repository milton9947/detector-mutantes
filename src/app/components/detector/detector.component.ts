import { Component } from '@angular/core';
import { isMutant } from '../../logic/mutant-logic';

@Component({
  selector: 'app-detector',
  templateUrl: './detector.component.html',
  styleUrls: ['./detector.component.css']
})
export class DetectorComponent {

  dnaInput: string = '["ATGCGA","CAGTGC","TTATGT","AGAAGG","CCCCTA","TCACTG"]';
  

  dnaInputArray: string[] = [];
  

  isMutantResult: boolean | null = null;

  validar() {
    try {
      this.dnaInputArray = JSON.parse(this.dnaInput);
      
      this.isMutantResult = isMutant(this.dnaInputArray);
    } catch (e) {
      alert("Error: El formato de ADN debe ser un array de strings válido.");
      this.dnaInputArray = [];
      this.isMutantResult = null;
    }
  }
}