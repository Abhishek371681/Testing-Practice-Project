
const capitalizeFirstLetter = require("./Capitalize");

test("capitalizes the first letter", () => {
  expect(capitalizeFirstLetter("america")).toBe("America");
});

test('Capitalize First Letter', () => {
  expect(capitalizeFirstLetter('india')).toBe('India');
});
