class KthLargest {
  private readonly k: number;
  private readonly minHeap: number[] = [];

  constructor(k: number, nums: number[]) {
    this.k = k;
    for (const num of nums) {
      this.add(num);
    }
  }

  add(val: number): number {
    this.push(val);
    if (this.minHeap.length > this.k) {
      this.pop();
    }
    return this.minHeap[0] ?? val;
  }

  private push(val: number): void {
    const heap = this.minHeap;
    heap.push(val);
    let idx = heap.length - 1;

    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      const parentVal = heap[parent];
      const currentVal = heap[idx];
      if (parentVal === undefined || currentVal === undefined || parentVal <= currentVal) {
        break;
      }
      heap[parent] = currentVal;
      heap[idx] = parentVal;
      idx = parent;
    }
  }

  private pop(): number | undefined {
    const heap = this.minHeap;
    if (heap.length === 0) return undefined;

    const top = heap[0];
    const last = heap.pop();

    if (heap.length > 0 && last !== undefined) {
      heap[0] = last;
      let idx = 0;
      const len = heap.length;

      while (true) {
        const left = (idx << 1) + 1;
        const right = left + 1;
        let smallest = idx;

        const smallestVal = heap[smallest];
        const leftVal = heap[left];
        if (left < len && leftVal !== undefined && smallestVal !== undefined && leftVal < smallestVal) {
          smallest = left;
        }

        const currentSmallestVal = heap[smallest];
        const rightVal = heap[right];
        if (right < len && rightVal !== undefined && currentSmallestVal !== undefined && rightVal < currentSmallestVal) {
          smallest = right;
        }

        if (smallest === idx) break;

        const idxVal = heap[idx];
        const smallestSwapVal = heap[smallest];
        if (idxVal !== undefined && smallestSwapVal !== undefined) {
          heap[idx] = smallestSwapVal;
          heap[smallest] = idxVal;
        }
        idx = smallest;
      }
    }

    return top;
  }
}
