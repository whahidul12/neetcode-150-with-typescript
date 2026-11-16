const DIGIT_TO_LETTERS: Readonly<Record<string, string>> = {
  "2": "abc",
  "3": "def",
  "4": "ghi",
  "5": "jkl",
  "6": "mno",
  "7": "pqrs",
  "8": "tuv",
  "9": "wxyz",
}

export function letterCombinations(digits: string): string[] {
  if (digits.length === 0) {
    return []
  }

  const result: string[] = []
  const current: string[] = []

  function backtrack(index: number): void {
    if (index === digits.length) {
      result.push(current.join(""))
      return
    }

    const digit = digits.charAt(index)
    const letters = DIGIT_TO_LETTERS[digit]
    if (!letters) {
      return
    }

    for (let i = 0; i < letters.length; i++) {
      const ch = letters.charAt(i)
      if (!ch) {
        continue
      }

      current.push(ch)
      backtrack(index + 1)
      current.pop()
    }
  }

  backtrack(0)
  return result
}
