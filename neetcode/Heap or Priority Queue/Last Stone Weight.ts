function lastStoneWeight(stones: number[]): number {
  const heap: number[] = [];

  const push = (val: number): void => {
    heap.push(val);
    let idx = heap.length - 1;

    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      const parentVal = heap[parent];
      const currentVal = heap[idx];
      if (parentVal === undefined || currentVal === undefined || parentVal >= currentVal) {
        break;
      }
      heap[parent] = currentVal;
      heap[idx] = parentVal;
      idx = parent;
    }
  };

  const pop = (): number => {
    if (heap.length === 0) return 0;

    const top = heap[0] ?? 0;
    const last = heap.pop();

    if (heap.length > 0 && last !== undefined) {
      heap[0] = last;
      let idx = 0;
      const len = heap.length;

      while (true) {
        const left = (idx << 1) + 1;
        const right = left + 1;
        let largest = idx;

        const largestVal = heap[largest];
        const leftVal = heap[left];
        if (left < len && leftVal !== undefined && largestVal !== undefined && leftVal > largestVal) {
          largest = left;
        }

        const currentLargestVal = heap[largest];
        const rightVal = heap[right];
        if (right < len && rightVal !== undefined && currentLargestVal !== undefined && rightVal > currentLargestVal) {
          largest = right;
        }

        if (largest === idx) break;

        const idxVal = heap[idx];
        const largestSwapVal = heap[largest];
        if (idxVal !== undefined && largestSwapVal !== undefined) {
          heap[idx] = largestSwapVal;
          heap[largest] = idxVal;
        }
        idx = largest;
      }
    }

    return top;
  };

  for (const stone of stones) {
    push(stone);
  }

  while (heap.length > 1) {
    const y = pop(); // heaviest
    const x = pop(); // second heaviest
    if (y !== x) {
      push(y - x);
    }
  }

  return heap[0] ?? 0;
}
