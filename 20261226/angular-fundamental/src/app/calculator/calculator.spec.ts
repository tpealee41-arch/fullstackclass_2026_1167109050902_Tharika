import { TestBed } from '@angular/core/testing';
import { Calculator } from './calculator';

describe('Calculator', () => {
  it('should show history in the child component', async () => {
    const fixture = TestBed.createComponent(Calculator);
    const c = fixture.componentInstance;
    for (const [a, op, b] of [['1', '+', '1'], ['2', '+', '3'], ['5', '/', '0'], ['0.1', '+', '0.2'], ['7', '-', '10'], ['4', '*', '2.5'], ['', '+', '1'], ['1', '%', '1']]) {
      c.num1 = a;
      c.operator = op;
      c.num2 = b;
      c.calculate();
    }
    await fixture.whenStable();
    const rows = [...fixture.nativeElement.querySelectorAll('li')].map((li: any) => li.textContent.trim());
    expect(rows).toEqual(['1 + 1 = 2', '2 + 3 = 5', '0.1 + 0.2 = 0.3', '7 - 10 = -3', '4 * 2.5 = 10']);
  });
});
