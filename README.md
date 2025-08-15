# Calculator

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.12.

## Live solution deployed

Github Pages [Calculator](https://yarielrg.github.io/calculator)

URL: https://yarielrg.github.io/calculator

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```
## Notes:

### How It’s Structured

- The calculator UI is defined in `app.component.html`, using buttons for digits, operators, and actions (clear, sign toggle, percent, equals).
- `app.component.ts` acts as the bridge between the UI and the logic, handling user events and delegating all calculations to `CalculatorService`.
- All calculation logic and state management are encapsulated in `calculator.service.ts`, making the code modular and testable.

### What was Assumed

- You’ll only be able to enter valid calculator inputs (numbers, operators, dot, percent, clear, sign toggle, equals). The UI and keyboard controls help prevent mistakes like double operators or too many dots in a number.
- The calculator works like a classic handheld one: it calculates left-to-right, without worrying about math precedence rules.
- If you try something tricky—like dividing by zero or entering an incomplete expression—the calculator won’t crash. Instead, it’ll show you an 'Error' message.

### How the Logic Flows
- Input: Every button press or key tap is turned into a list of tokens (numbers and operators). Special cases like negative numbers, decimals, and percentages are handled individually.
- Calculation: When you hit equals, the service builds a math expression from your tokens. If you use percent (like 150 * 20%), it turns that into 150 * 0.2 before calculating.
- Display: The screen updates instantly as you type, showing your current input or the result after you calculate.
- Sign Toggle: Switch a number from positive to negative and vice versa.
- Clear: The clear button resets everything.

### Edge Cases Handled

- Division by zero: You’ll see 'Error'.
- Multiple operators: Only sensible sequences are allowed; the rest are ignored or fixed.
- Duplicate dots: You can’t put two decimals in one number.
- Negative numbers: You can start with a negative or use it after an operator.
- Percent: Percentages are converted to fractions.
- Incomplete input: Nothing happens until you finish typing.
- Keyboard input: Only the right keys work; everything else is ignored.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
