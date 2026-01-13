import assert from "assert";
import { add, subtract, multiply, divide, power, operate } from "../src/assets/js/calculator.js";

console.log("Running calculator tests...");

assert.strictEqual(add(2,3), 5);
assert.strictEqual(subtract(5,2), 3);
assert.strictEqual(multiply(4,2), 8);
assert.strictEqual(divide(10,2), 5);
assert.strictEqual(power(2,3), 8);

// operate: a = current, b = previous
assert.strictEqual(operate("2","3","+"), 5); // 2 + 3
assert.strictEqual(operate("2","5","-"), 3); // 5 - 2
assert.strictEqual(operate("3","4","x"), 12); // 3 * 4
assert.strictEqual(operate("2","8",":"), 4); // 8 / 2
assert.strictEqual(operate("2","3","2^"), 9); // 3 ** 2

console.log("All tests passed.");