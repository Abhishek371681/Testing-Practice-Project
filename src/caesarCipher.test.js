const caesarCipher = require("./caesarCipher");

test("shifts letters by the given shift factor", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
});

test("wraps letters from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("preserves the original letter case", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("keeps punctuation, spaces, and non-alphabetical characters unchanged", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
