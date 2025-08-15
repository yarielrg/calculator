/* tslint:disable:no-unused-variable */

import { TestBed, inject } from '@angular/core/testing';
import { CalculatorService } from './calculator.service';

describe('Service: Calculator', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CalculatorService]
    });
  });

  it('should initialize with 0 display', inject([CalculatorService], (service: CalculatorService) => {
    expect(service.display()).toBe('0');
    expect(service.tokens()).toEqual([]);
  }));

  it('should clear all values', inject([CalculatorService], (service: CalculatorService) => {
    service.input('1');
    service.input('+');
    service.input('2');
    service.clear();
    expect(service.display()).toBe('0');
    expect(service.tokens()).toEqual([]);
  }));

  it('should handle basic addition', inject([CalculatorService], (service: CalculatorService) => {
    service.input('1');
    service.input('+');
    service.input('2');
    service.calculate();
    expect(service.display()).toBe('3');
  }));

  it('should handle basic subtraction', inject([CalculatorService], (service: CalculatorService) => {
    service.input('5');
    service.input('-');
    service.input('2');
    service.calculate();
    expect(service.display()).toBe('3');
  }));

  it('should handle basic multiplication', inject([CalculatorService], (service: CalculatorService) => {
    service.input('3');
    service.input('*');
    service.input('4');
    service.calculate();
    expect(service.display()).toBe('12');
  }));

  it('should handle basic division', inject([CalculatorService], (service: CalculatorService) => {
    service.input('8');
    service.input('/');
    service.input('2');
    service.calculate();
    expect(service.display()).toBe('4');
  }));

  it('should handle decimal input', inject([CalculatorService], (service: CalculatorService) => {
    service.input('1');
    service.input('.');
    service.input('5');
    service.input('+');
    service.input('2');
    service.input('.');
    service.input('5');
    service.calculate();
    expect(service.display()).toBe('4');
  }));

  it('should handle negative numbers', inject([CalculatorService], (service: CalculatorService) => {
    service.input('-');
    service.input('5');
    service.input('+');
    service.input('2');
    service.calculate();
    expect(service.display()).toBe('-3');
  }));

  it('should toggle sign', inject([CalculatorService], (service: CalculatorService) => {
    service.input('5');
    service.toggleSign();
    expect(service.display()).toBe('-5');
    service.toggleSign();
    expect(service.display()).toBe('5');
  }));

  it('should handle percentage calculation', inject([CalculatorService], (service: CalculatorService) => {
    service.input('150');
    service.input('*');
    service.input('2');
    service.input('0');
    service.input('%');
    service.calculate();
    expect(service.display()).toBe('30');
  }));

  it('should handle chained operations', inject([CalculatorService], (service: CalculatorService) => {
    service.input('2');
    service.input('+');
    service.input('3');
    service.input('*');
    service.input('4');
    service.calculate();
    expect(service.display()).toBe('14');
  }));

  it('should handle chained operations with percentage in the end', inject([CalculatorService], (service: CalculatorService) => {
    service.input('100');
    service.input('+');
    service.input('2');
    service.input('*');
    service.input('50');
    service.input('%');
    service.calculate();
    expect(service.display()).toBe('101');
  }));

  it('should handle chained operations with percentage in the begining', inject([CalculatorService], (service: CalculatorService) => {
    service.input('2');
    service.input('*');
    service.input('50');
    service.input('%');
    service.input('+');
    service.input('1');
    service.calculate();
    expect(service.display()).toBe('2');
  }));

  it('should handle division by zero', inject([CalculatorService], (service: CalculatorService) => {
    service.input('5');
    service.input('/');
    service.input('0');
    service.calculate();
    expect(['Error', 'Infinity', 'NaN']).toContain(service.display());
  }));

  it('should handle multiple decimal points in a number', inject([CalculatorService], (service: CalculatorService) => {
    service.input('1');
    service.input('.');
    service.input('5');
    service.input('.'); // should be ignored
    service.input('5');
    service.calculate();
    expect(service.display()).toBe('1.55');
  }));

  it('should handle consecutive operators', inject([CalculatorService], (service: CalculatorService) => {
    service.input('5');
    service.input('+');
    service.input('-');
    service.input('2');
    service.calculate();
    expect(service.display()).toBe('3');
  }));

  it('should handle input after calculation', inject([CalculatorService], (service: CalculatorService) => {
    service.input('2');
    service.input('+');
    service.input('2');
    service.calculate();
    expect(service.display()).toBe('4');
    service.input('1');
    expect(service.display()).toBe('1');
  }));

  it('should handle clear after calculation', inject([CalculatorService], (service: CalculatorService) => {
    service.input('2');
    service.input('+');
    service.input('2');
    service.calculate();
    service.clear();
    expect(service.display()).toBe('0');
    expect(service.tokens()).toEqual([]);
  }));

  it('should handle keyboard events (simulated)', inject([CalculatorService], (service: CalculatorService) => {
    // Simulate key presses
    const keys = ['1', '+', '2', 'Enter'];
    keys.forEach(key => {
      if (['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/','%'].includes(key)) {
        service.input(key);
      } else if (key === 'Enter' || key === '=') {
        service.calculate();
      } else if (key === 'Backspace' || key === 'Delete' || key.toLowerCase() === 'c') {
        service.clear();
      }
    });
    expect(service.display()).toBe('3');
  }));

  it('should handle edge case: empty input then calculate', inject([CalculatorService], (service: CalculatorService) => {
    service.calculate();
    expect(service.display()).toBe('0');
  }));
});
