function firstNonRepeatingChar(str: string): string | null {
  const freq: Record<string, number> = {};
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


console.log(firstNonRepeatingChar('radhe'))