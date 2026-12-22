// /24 のサブネットを 256 文字で表す。1 文字が IP 1 個で、16 文字ごとに /28 の 1 ブロックになる。
//   .  空き
//   r  AWS が予約している (先頭の 4 個と最後の 1 個)
//   u  ほかの ENI が使っている (Fargate の Pod など)
//   n  Node 自身の IP
//   p  Node が持ち、Pod が使っている IP
//   w  Node が持ち、まだ Pod に割り当てていない IP
// 数 (使用中の IP、空いている /28) は実測に合わせ、どのマスが埋まるかは乱数で決める。
// 乱数の種を固定して、ビルドのたびに同じ絵にする。

const SIZE = 256
const ROW = 16
const RESERVED = [0, 1, 2, 3, 255]

function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function emptySubnet() {
  const cells = Array(SIZE).fill('.')
  for (const i of RESERVED) cells[i] = 'r'
  return cells
}

// 空いているマスから count 個を選び、type で埋める。keepRows の行には置かない
function fill(cells, rand, count, type, keepRows = []) {
  const free = []
  cells.forEach((t, i) => {
    if (t === '.' && !keepRows.includes(Math.floor(i / ROW))) free.push(i)
  })
  for (let n = 0; n < count; n++) {
    const k = Math.floor(rand() * free.length)
    cells[free[k]] = type
    free.splice(k, 1)
  }
}

// count 個の IP が全体に散らばったサブネット。freeRows の行だけは 1 つも置かない
function scattered({ seed, count, freeRows = [] }) {
  const rand = mulberry32(seed)
  const cells = emptySubnet()
  // 予約のない行に、まず 1 個ずつ置く。空いている /28 が freeRows のほかに残らないようにする
  let placed = 0
  for (let r = 1; r < ROW - 1; r++) {
    if (freeRows.includes(r)) continue
    cells[r * ROW + Math.floor(rand() * ROW)] = 'u'
    placed++
  }
  fill(cells, rand, count - placed, 'u', freeRows)
  return cells
}

// Node が /28 の prefix で IP を取ったサブネット。pods 個の Pod が載っている
function withPrefix(pods) {
  const cells = emptySubnet()
  cells[4] = 'n'
  for (let i = 0; i < Math.ceil(pods / ROW) * ROW; i++) cells[ROW + i] = i < pods ? 'p' : 'w'
  return cells
}

// 断片化したサブネットで、Node が secondary IP を 1 個ずつ取った様子
function withSecondary({ seed, others, pods, spare }) {
  const cells = scattered({ seed, count: others })
  const rand = mulberry32(seed + 1)
  fill(cells, rand, pods, 'p')
  fill(cells, rand, spare, 'w')
  return cells
}

export const scenes = {
  empty: emptySubnet(),
  // 既定の動き: Pod 3 個で /28 を 1 つ、17 個で 2 つ
  prefix3: withPrefix(3),
  prefix14: withPrefix(14),
  prefix17: withPrefix(17),
  // 実測: ENI 41 個で空きの IP は 210 個、空いている /28 は 0
  azA: scattered({ seed: 11, count: 41 }),
  // 実測: 空きの IP は 54 個、空いている /28 は 0
  azC: scattered({ seed: 23, count: 197 }),
  // 実測: ENI 37 個で空きの IP は 214 個、空いている /28 は 2
  azD: scattered({ seed: 37, count: 37, freeRows: [6, 11] }),
  // 実測: c5a.large の Node が Pod 14 個に IP を 29 個持っていた
  secondary: withSecondary({ seed: 11, others: 41, pods: 14, spare: 15 }),
}

for (const key of Object.keys(scenes)) scenes[key] = scenes[key].join('')
