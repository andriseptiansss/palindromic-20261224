import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

// For every input line, the length of its longest palindromic substring.
// Characters compare exactly as written: case, spaces and punctuation
// all count, and an empty line answers 0. Manacher's algorithm in its
// two-array form (odd and even radii over the raw bytes) keeps each
// line linear, so a 5,000-character line of one repeated character is
// no slower than any other. No separator markers are inserted, so
// lines holding ^, # or $ need no special casing.
// One scratch array reused for every line: a test can hold 20,000
// lines, and allocating two radius arrays per line is the only cost
// that grows with the line count rather than the byte count.
const scratch = new Int32Array(5000)

function longestPalindromeLength(bytes) {
  const n = bytes.length
  if (n === 0) return 0
  let best = 1

  // Odd radii: d1[i] = number of palindromes centred at i, so the
  // longest odd palindrome there spans 2 * d1[i] - 1 characters.
  const d1 = scratch
  let left = 0
  let right = -1
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1)
    while (
      i - radius >= 0 &&
      i + radius < n &&
      bytes[i - radius] === bytes[i + radius]
    ) {
      radius++
    }
    d1[i] = radius
    if (i + radius - 1 > right) {
      left = i - radius + 1
      right = i + radius - 1
    }
    const length = 2 * radius - 1
    if (length > best) best = length
  }

  if (best === n) return best

  // Even radii: d2[i] = radius of the longest palindrome centred
  // between i - 1 and i, spanning 2 * d2[i] characters. The same
  // scratch array serves again; every slot is rewritten before use.
  const d2 = scratch
  left = 0
  right = -1
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1)
    while (
      i - radius - 1 >= 0 &&
      i + radius < n &&
      bytes[i - radius - 1] === bytes[i + radius]
    ) {
      radius++
    }
    d2[i] = radius
    if (i + radius - 1 > right) {
      left = i - radius
      right = i + radius - 1
    }
    const length = 2 * radius
    if (length > best) best = length
  }

  return best
}

const env = process.env
const inDir = env.MAKEFUN_INPUT_DIR || '/input'
const outDir = env.MAKEFUN_OUTPUT_DIR || '/output'

for (const file of readdirSync(inDir)) {
  if (!file.endsWith('.in')) continue
  const data = readFileSync(inDir + '/' + file)
  const answers = []
  let start = 0
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(longestPalindromeLength(data.subarray(start, i)))
      start = i + 1
    }
  }
  writeFileSync(outDir + '/' + file.slice(0, -3) + '.out', answers.join('\n') + '\n')
}
