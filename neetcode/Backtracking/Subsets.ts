export function subsets(nums: number[]): number[][] {
  const result: number[][] = []
  const current: number[] = []

  function backtrack(index: number): void {
    if (index === nums.length) {
      result.push([...current])
      return
    }

    const value = nums[index]
    if (value === undefined) {
      return
    }

    // Choice 1: Include nums[index]
    current.push(value)
    backtrack(index + 1)
    current.pop()

    // Choice 2: Exclude nums[index]
    backtrack(index + 1)
  }

  backtrack(0)
  return result
}
