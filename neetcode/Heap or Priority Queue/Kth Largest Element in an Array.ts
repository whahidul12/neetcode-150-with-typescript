function findKthLargest(nums: number[], k: number): number {
  const target = nums.length - k;
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const pivotIdx = left + Math.floor(Math.random() * (right - left + 1));
    const pivot = nums[pivotIdx] ?? 0;

    // 3-way partition:
    // [left .. lt - 1]     < pivot
    // [lt .. gt]           == pivot
    // [gt + 1 .. right]    > pivot
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      const current = nums[i] ?? 0;
      if (current < pivot) {
        swap(nums, lt, i);
        lt++;
        i++;
      } else if (current > pivot) {
        swap(nums, i, gt);
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      return pivot;
    }
  }

  return nums[target] ?? 0;
}

function swap(arr: number[], i: number, j: number): void {
  if (i === j) return;
  const tmp = arr[i];
  const other = arr[j];
  if (tmp !== undefined && other !== undefined) {
    arr[i] = other;
    arr[j] = tmp;
  }
}
