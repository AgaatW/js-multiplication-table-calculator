// Pure calculator functions (no DOM)
export function add(a, b) {
  return a + b;
}
export function subtract(a, b) {
  return a - b;
}
export function multiply(a, b) {
  return a * b;
}
export function divide(a, b) {
  return a / b;
}
export function power(a, b) {
  return a ** b;
}

// Operate with the same operand order as the app:
// a = currentNumber, b = previousNumber; operations like subtraction/division use b op a
export function operate(a, b, operator) {
  const x = Number(a);
  const y = Number(b);
  switch (operator) {
    case "+":
      return add(x, y);
    case "-":
      return y - x;
    case "x":
    case "*":
      return multiply(x, y);
    case ":":
    case "/":
      return divide(y, x);
    case "2^":
      return power(y, x);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}