import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {
  tokens = signal<string[]>([]);
  resultMode = signal<boolean>(false);
  justCalculated = signal<boolean>(false);
  display = signal<string>('0');
  operation = computed(() => this.tokens().join(' '));

  /**
   * Resets the calculator to its initial state, clearing all tokens and display.
   */
  clear(): void {
    this.display.set('0');
    this.tokens.set([]);
    this.justCalculated.set(false);
    this.resultMode.set(false);
  }

  /**
   * Handles user input for the calculator, updating tokens and display accordingly.
   * @param value The string value entered by the user (number, operator, or dot).
   */
  input(value: string): void {
    if (this.justCalculated() && /[0-9.]/.test(value)) {
      this.tokens.set([]);
      this.display.set('0');
      this.justCalculated.set(false);
      this.resultMode.set(false);
    }

    if (this.resultMode()) {
      if (this.isOperator(value)) {
        this.resetTokensFromDisplay();
      }
    }

    let tokens = [...this.tokens()];

    if (value === '-' && tokens.length === 0) {
      this.addNegativeToken(tokens);
      return;
    }

    const inputType = this.getInputType(value);
    if (inputType === 'operator') {
      const last = tokens[tokens.length - 1];
      if (/[+\-*/%]/.test(last) && value === '-') {
        tokens.push('-');
        this.tokens.set(tokens);
        this.display.set(tokens.join(' '));
        this.resultMode.set(false);
        return;
      }
    }
    switch (inputType) {
      case 'number':
        tokens = this.handleNumberInput(tokens, value);
        break;
      case 'operator':
        tokens = this.handleOperatorInput(tokens, value);
        break;
      default:
        break;
    }
    this.tokens.set(tokens);
    if (!this.resultMode()) {
      this.display.set(tokens.join(' '));
    }
    this.resultMode.set(false);
  }

  /**
   * Determines the type of input (number, operator, or other).
   * @param value The input string to classify.
   * @returns 'number', 'operator', or 'other' depending on the input.
   */
  private getInputType(value: string): 'number' | 'operator' | 'other' {
    if (/[0-9.]/.test(value)) return 'number';
    if (this.isOperator(value)) return 'operator';
    return 'other';
  }

  /**
   * Resets tokens from the current display value, used after calculation or error.
   */
  private resetTokensFromDisplay(): void {
    this.tokens.set([this.display() === 'Error' ? '0' : this.display()]);
    this.resultMode.set(false);
    this.justCalculated.set(false);
  }

  /**
   * Adds a negative sign as the first token for negative number input.
   * @param tokens The current array of tokens to update.
   */
  private addNegativeToken(tokens: string[]): void {
    tokens.push('-');
    this.tokens.set(tokens);
    this.display.set(tokens.join(' '));
    this.resultMode.set(false);
  }

  /**
   * Checks if the given value is a valid operator.
   * @param value The string to check.
   * @returns True if the value is an operator, false otherwise.
   */
  private isOperator(value: string): boolean {
    return ['+', '-', '*', '/', '%'].includes(value);
  }

  /**
   * Handles number or dot input, updating tokens and display as needed.
   * @param tokens The current array of tokens.
   * @param value The number or dot input.
   * @returns The updated array of tokens.
   */
  private handleNumberInput(tokens: string[], value: string): string[] {
    const last = tokens[tokens.length - 1];

    if (this.isNegativeStart(tokens)) {
      return this.handleNegativeStart(tokens, value);
    }

    if (this.isNegativeAfterOperator(tokens, value)) {
      return this.handleNegativeAfterOperator(tokens, value);
    }

    if (this.isDuplicateDot(last, value)) {
      return tokens;
    }

    if (this.isNewToken(tokens, last)) {
      return this.handleNewToken(tokens, value);
    }

    return this.appendToLastToken(tokens, value);
  }

  /**
   * Checks if the input is starting with a negative sign.
   * @param tokens The current array of tokens.
   * @returns True if the first token is '-', false otherwise.
   */
  private isNegativeStart(tokens: string[]): boolean {
    return tokens.length === 1 && tokens[0] === '-';
  }

  /**
   * Handles input when starting with a negative sign.
   * @param tokens The current array of tokens.
   * @param value The number or dot input.
   * @returns The updated array of tokens.
   */
  private handleNegativeStart(tokens: string[], value: string): string[] {
    tokens[0] = '-' + (value === '.' ? '0.' : value);
    this.display.set(tokens[0]);
    return tokens;
  }

  /**
   * Checks if the input is a negative number after an operator.
   * @param tokens The current array of tokens.
   * @param value The number or dot input.
   * @returns True if the last token is '-' after an operator, false otherwise.
   */
  private isNegativeAfterOperator(tokens: string[], value: string): boolean {
    return (
      tokens.length >= 2 &&
      /[+\-*/%]/.test(tokens[tokens.length - 2]) &&
      tokens[tokens.length - 1] === '-' &&
      (value !== '.' || value === '.')
    );
  }

  /**
   * Handles input for negative numbers after an operator.
   * @param tokens The current array of tokens.
   * @param value The number or dot input.
   * @returns The updated array of tokens.
   */
  private handleNegativeAfterOperator(tokens: string[], value: string): string[] {
    if (value === '.') {
      tokens[tokens.length - 1] = '-0.';
    } else {
      tokens[tokens.length - 1] = '-' + value;
    }
    this.display.set(tokens[tokens.length - 1]);
    return tokens;
  }

  /**
   * Checks if the input is a duplicate dot in the current token.
   * @param last The last token in the array.
   * @param value The input value.
   * @returns True if the last token already contains a dot and value is '.', false otherwise.
   */
  private isDuplicateDot(last: string | undefined, value: string): boolean {
    return value === '.' && !!last && last.includes('.');
  }

  /**
   * Checks if a new token should be started (empty tokens or last is operator).
   * @param tokens The current array of tokens.
   * @param last The last token in the array.
   * @returns True if a new token should be started, false otherwise.
   */
  private isNewToken(tokens: string[], last: string | undefined): boolean {
    return tokens.length === 0 || (!!last && /[+\-*/%]/.test(last));
  }

  /**
   * Handles starting a new token for number or dot input.
   * @param tokens The current array of tokens.
   * @param value The number or dot input.
   * @returns The updated array of tokens.
   */
  private handleNewToken(tokens: string[], value: string): string[] {
    tokens.push(value === '.' ? '0.' : value); // E.g., value '.' -> '0.'
    this.display.set(tokens[tokens.length - 1]);
    return tokens;
  }

  /**
   * Appends the input value to the last token in the array.
   * @param tokens The current array of tokens.
   * @param value The number or dot input.
   * @returns The updated array of tokens.
   */
  private appendToLastToken(tokens: string[], value: string): string[] {
    tokens[tokens.length - 1] += value;
    this.display.set(tokens[tokens.length - 1]);
    return tokens;
  }

  /**
   * Handles operator input, updating tokens and display as needed.
   * @param tokens The current array of tokens.
   * @param value The operator input.
   * @returns The updated array of tokens.
   */
  private handleOperatorInput(tokens: string[], value: string): string[] {
    let last = tokens[tokens.length - 1];
    if (!last) return tokens;
    if (/^\-\d+(\.\d+)?$/.test(last) || last === '%') {
      tokens.push(value);
      this.display.set(tokens.join(' '));
      this.resultMode.set(false);
      return tokens;
    }
    if (/[+\-*/%]/.test(last)) {
      if (value === '-') {
        tokens.push('-');
      }
      return tokens;
    }
    tokens.push(value);
    this.display.set(tokens.join(' '));
    this.resultMode.set(false);
    return tokens;
  }

  /**
   * Calculates the result of the current tokenized expression and updates the display.
   * Supports percentage calculations (e.g., 150*20% is treated as 150*0.2).
   * Allows trailing % as a valid ending for calculation.
   */
  calculate(): void {
    const tokens = this.tokens();
    const last = tokens[tokens.length - 1];
    if (!last) return;
    let expr = tokens.join(' ');
    expr = expr.replace(/×/g, '*').replace(/÷/g, '/');
    let percentOpPattern = /(\d+(?:\.\d+)?)(\s*[+\-*/]\s*)(\d+(?:\.\d+)?)(\s*%)/g;

    while (percentOpPattern.test(expr)) {
      expr = expr.replace(percentOpPattern, (match, left, op, right) => `${left}${op}(${right}/100)`);
    }

    expr = expr.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    try {
      const result = Function('return ' + expr)();
      this.display.set(isNaN(result) ? 'Error' : result.toString());
      this.justCalculated.set(true);
      this.resultMode.set(true);
    } catch {
      this.display.set('Error');
      this.resultMode.set(true);
    }
  }

  /**
   * Toggles the sign of the last number token in the array.
   */
  toggleSign(): void {
    const tokens = [...this.tokens()];
    let last = tokens[tokens.length - 1];
    if (last && /^-?\d*\.?\d+$/.test(last)) {
      if (last.startsWith('-')) {
        tokens[tokens.length - 1] = last.slice(1);
      } else {
        tokens[tokens.length - 1] = '-' + last;
      }
      this.display.set(tokens[tokens.length - 1]);
      this.tokens.set(tokens);
    }
  }
}
