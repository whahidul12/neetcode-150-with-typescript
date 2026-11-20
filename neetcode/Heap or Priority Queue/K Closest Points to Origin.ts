type Point = [number, number];

interface HeapEntry {
  distSq: number;
  point: Point;
}

function kClosest(points: number[][], k: number): number[][] {
  const heap: HeapEntry[] = [];

  const push = (entry: HeapEntry): void => {
    heap.push(entry);
    let idx = heap.length - 1;

    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      const parentEntry = heap[parent];
      const currentEntry = heap[idx];
      if (
        parentEntry === undefined ||
        currentEntry === undefined ||
        parentEntry.distSq >= currentEntry.distSq
      ) {
        break;
      }
      heap[parent] = currentEntry;
      heap[idx] = parentEntry;
      idx = parent;
    }
  };

  const replaceTop = (entry: HeapEntry): void => {
    if (heap.length === 0) return;
    heap[0] = entry;
    let idx = 0;
    const len = heap.length;

    while (true) {
      const left = (idx << 1) + 1;
      const right = left + 1;
      let largest = idx;

      const largestEntry = heap[largest];
      const leftEntry = heap[left];
      if (
        left < len &&
        leftEntry !== undefined &&
        largestEntry !== undefined &&
        leftEntry.distSq > largestEntry.distSq
      ) {
        largest = left;
      }

      const currentLargestEntry = heap[largest];
      const rightEntry = heap[right];
      if (
        right < len &&
        rightEntry !== undefined &&
        currentLargestEntry !== undefined &&
        rightEntry.distSq > currentLargestEntry.distSq
      ) {
        largest = right;
      }

      if (largest === idx) break;

      const idxEntry = heap[idx];
      const largestSwapEntry = heap[largest];
      if (idxEntry !== undefined && largestSwapEntry !== undefined) {
        heap[idx] = largestSwapEntry;
        heap[largest] = idxEntry;
      }
      idx = largest;
    }
  };

  for (const pt of points) {
    const x = pt[0] ?? 0;
    const y = pt[1] ?? 0;
    const distSq = x * x + y * y;
    const point: Point = [x, y];

    if (heap.length < k) {
      push({ distSq, point });
    } else {
      const farthest = heap[0];
      if (farthest !== undefined && distSq < farthest.distSq) {
        replaceTop({ distSq, point });
      }
    }
  }

  return heap.map((entry) => entry.point);
}
