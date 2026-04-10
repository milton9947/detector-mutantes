export function isMutant(dna: string[]): boolean {
  const n = dna.length;
  let sequencesFound = 0;

 
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      for (const [dr, dc] of dirs) {
        if (checkSequence(r, c, dr, dc, dna, n)) {
          sequencesFound++;
        }
        if (sequencesFound > 1) return true; // 
      }
    }
  }
  return false;
}

function checkSequence(r: number, c: number, dr: number, dc: number, dna: string[], n: number): boolean {
  const char = dna[r][c];
  if (!char || !['A', 'T', 'C', 'G'].includes(char)) return false; // [cite: 21]

  for (let i = 1; i < 4; i++) {
    const nr = r + dr * i;
    const nc = c + dc * i;
    if (nr < 0 || nr >= n || nc < 0 || nc >= n || dna[nr][nc] !== char) {
      return false;
    }
  }
  return true;
}