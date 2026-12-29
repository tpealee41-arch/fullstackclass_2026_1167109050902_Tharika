import { Component, Input } from '@angular/core';
import { Calculation } from '../../model/calculation';

@Component({
  selector: 'app-calculation-history',
  templateUrl: './calculation-history.html',
  styleUrl: './calculation-history.scss',
})
export class CalculationHistory {
  @Input() items: Calculation[] = [];
}
