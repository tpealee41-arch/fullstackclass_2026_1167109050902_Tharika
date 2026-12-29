import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calculation } from '../../model/calculation';
import { CalculationHistory } from '../calculation-history/calculation-history';

@Component({
  imports: [FormsModule, CalculationHistory],
  selector: 'app-calculator',
  styleUrl: './calculator.scss',
  templateUrl: './calculator.html',
})
export class Calculator {
  num1 = '';
  operator = '';
  num2 = '';

  readonly errorMessage = signal('');
  readonly history = signal<Calculation[]>([]);

  calculate(): void {
    const a = Number(this.num1);
    const b = Number(this.num2);
    const op = this.operator.trim();

    if (!this.num1.trim() || !this.num2.trim() || !Number.isFinite(a) || !Number.isFinite(b)) {
      this.errorMessage.set('กรุณากรอกตัวแปรที่ 1 และ 2 เป็นตัวเลข');
      return;
    }

    let result: number;
    switch (op) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.errorMessage.set('ไม่สามารถหารด้วย 0 ได้');
          return;
        }
        result = a / b;
        break;
      default:
        this.errorMessage.set('Operator ต้องเป็น +, -, * หรือ / เท่านั้น');
        return;
    }

    // ปัดเศษ เพื่อไม่ให้ 0.1 + 0.2 แสดงเป็น 0.30000000000000004
    result = Number(result.toPrecision(12));

    this.errorMessage.set('');
    this.history.update((items) => [
      ...items,
      { id: items.length + 1, num1: a, operator: op, num2: b, result },
    ]);
  }
}
