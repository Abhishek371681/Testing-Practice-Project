function isUppercaseLetter(char) {
    return char >= "A" && char <= "Z";
}

function isLowercaseLetter(char) {
    return char >= "a" && char <= "z";
}

function shiftLetter(char, shift) {
    const alphabetStart = isUppercaseLetter(char) ? "A".charCodeAt(0) : "a".charCodeAt(0);
    const letterPosition = char.charCodeAt(0) - alphabetStart;
    const shiftedPosition = (letterPosition + shift) % 26;

    return String.fromCharCode(alphabetStart + shiftedPosition);
}

function caesarCipher(text, shift) {
    return text
        .split("")
        .map((char) => {
            if (isUppercaseLetter(char) || isLowercaseLetter(char)) {
                return shiftLetter(char, shift);
            }

            return char;
        })
        .join("");
}

module.exports = caesarCipher;
