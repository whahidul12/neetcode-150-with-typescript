function isPalindrome(str: string, left: number, right: number): boolean {
  let l = left
  let r = right

  while (l < r) {
    if (str.charAt(l) !== str.charAt(r)) {
      return false
    }
    l++
    r--
  }

  return true
}

export function partition(s: string): string[][] {
  const result: string[][] = []
  const current: string[] = []

  function backtrack(startIndex: number): void {
    if (startIndex === s.length) {
      result.push([...current])
      return
    }

    for (let endIndex = startIndex; endIndex < s.length; endIndex++) {
      if (isPalindrome(s, startIndex, endIndex)) {
        current.push(s.slice(startIndex, endIndex + 1))
        backtrack(endIndex + 1)
        current.pop()
      }
    }
  }

  backtrack(0)
  return result
}
