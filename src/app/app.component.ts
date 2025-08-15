import { Component, inject, OnDestroy } from '@angular/core';

import { CalculatorService } from './calculator.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  private readonly calculator = inject(CalculatorService);
  private readonly keydownHandler = (event: KeyboardEvent) => {
    const allowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '%'];
    if (allowed.includes(event.key)) {
      this.input(event.key);
    } else if (event.key === 'Enter' || event.key === '=') {
      this.calculate();
    } else if (event.key === 'Backspace' || event.key === 'Delete' || event.key.toLowerCase() === 'c') {
      this.clear();
    }
  };

  constructor() {
    window.addEventListener('keydown', this.keydownHandler);
  }

  ngOnDestroy() {
    window.removeEventListener('keydown', this.keydownHandler);
  }

  get display() {
    return this.calculator.display;
  }

  get operation() {
    return this.calculator.operation;
  }

  get resultMode() {
    return this.calculator.resultMode;
  }

  input(value: string): void {
    this.calculator.input(value);
  }

  clear(): void {
    this.calculator.clear();
  }

  calculate(): void {
    this.calculator.calculate();
  }

  toggleSign(): void {
    this.calculator.toggleSign();
  }
}
