function leastInterval(tasks: string[], n: number): number {
  if (n === 0) return tasks.length;

  const freq = new Int32Array(26);
  let maxFreq = 0;

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    if (task === undefined) continue;
    const idx = task.charCodeAt(0) - 65; // 'A' = 65
    if (idx < 0 || idx >= 26) continue;

    const next = (freq[idx] ?? 0) + 1;
    freq[idx] = next;
    if (next > maxFreq) {
      maxFreq = next;
    }
  }

  let maxCount = 0;
  for (let i = 0; i < 26; i++) {
    if (freq[i] === maxFreq) {
      maxCount++;
    }
  }

  const formulaResult = (maxFreq - 1) * (n + 1) + maxCount;
  return formulaResult > tasks.length ? formulaResult : tasks.length;
}
