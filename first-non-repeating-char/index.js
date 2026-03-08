"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function firstNonRepeatingChar(str) {
    const freq = {};
    for (let s of str) {
        freq[s] = (freq[s] || 0) + 1;
    }
    for (const ch of str) {
        if (freq[ch] === 1) {
            return ch;
        }
    }
    return null;
}
console.log(firstNonRepeatingChar('radhe'));
//# sourceMappingURL=index.js.map