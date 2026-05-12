const calculator = require("./calculator")

test("add Function", () => {
    expect(calculator.add(5, 4)).toBe(9);
});


test("subtract Function", () => {
    expect(calculator.subtract(5, 4)).toBe(1);
});

test("Multiply Function", () => {
    expect(calculator.multiply(5, 4)).toBe(20);
});

test("Division Function", () => {
    expect(calculator.division(10, 2)).toBe(5);
});