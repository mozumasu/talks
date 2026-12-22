<script setup>
import { computed } from 'vue'
import { scenes } from '../subnets.js'

// /24 のサブネットを 16 × 16 のマスで描く。1 マスが IP 1 個で、横 1 行が /28 の 1 ブロック。
// どのマスが埋まるかは subnets.js に書く
const props = defineProps({
  scene: { type: String, required: true },
  // ここに書いた種類のマスは、まだ無いものとして空きで描く
  hide: { type: String, default: '' },
  // 行ごとに、/28 として取れるかを右に出す
  judge: { type: Boolean, default: false },
  // 印を出す前から右の幅を空けておく。クリックで印を出しても、マスの位置が動かない
  room: { type: Boolean, default: false },
  // prefix として取った行。赤い枠で囲む
  boxed: { type: Array, default: () => [] },
  label: { type: String, required: true },
})

const PITCH = 18
const CELL = 15
const GRID = 16 * PITCH - (PITCH - CELL)
const NAMES = { '.': 'free', r: 'reserved', u: 'used', n: 'node', p: 'pod', w: 'spare' }

const rows = computed(() =>
  Array.from({ length: 16 }, (_, r) => {
    const cells = Array.from({ length: 16 }, (_, c) => {
      const type = scenes[props.scene][r * 16 + c]
      return NAMES[props.hide.includes(type) ? '.' : type]
    })
    return { r, cells, free: cells.every((name) => name === 'free') }
  }),
)
</script>

<template>
  <svg class="subnet-grid" :viewBox="`-3 -3 ${GRID + 6 + (judge || room ? 30 : 0)} ${GRID + 6}`" role="img" :aria-label="label">
    <g v-for="row in rows" :key="row.r">
      <rect
        v-for="(name, c) in row.cells"
        :key="c"
        class="cell"
        :class="`is-${name}`"
        :x="c * PITCH"
        :y="row.r * PITCH"
        :width="CELL"
        :height="CELL"
        rx="2.5"
      />
      <rect
        v-if="boxed.includes(row.r) || (judge && row.free)"
        class="block"
        x="-2"
        :y="row.r * PITCH - 2"
        :width="GRID + 4"
        :height="CELL + 4"
        rx="4"
      />
      <template v-if="judge">
        <circle v-if="row.free" class="ok" :cx="GRID + 17" :cy="row.r * PITCH + CELL / 2" r="5.5" />
        <path
          v-else
          class="ng"
          :transform="`translate(${GRID + 17} ${row.r * PITCH + CELL / 2})`"
          d="M-4.5,-4.5 L4.5,4.5 M4.5,-4.5 L-4.5,4.5"
        />
      </template>
    </g>
  </svg>
</template>

<style>
@keyframes subnet-grid-in {
  from { opacity: 0; transform: scale(0.4); }
  to { opacity: 1; transform: none; }
}
.subnet-grid { display: block; overflow: visible; }
.subnet-grid .cell { fill: #fff; stroke: var(--theme-gray-100); stroke-width: 1; transform-box: fill-box; transform-origin: center; }
.subnet-grid .cell:not(.is-free):not(.is-reserved) { animation: subnet-grid-in 0.35s var(--theme-ease-out) both; }
.subnet-grid .cell.is-reserved { fill: var(--theme-gray-100); }
.subnet-grid .cell.is-used { fill: var(--theme-gray-500); stroke: var(--theme-gray-500); }
.subnet-grid .cell.is-node { fill: var(--theme-navy); stroke: var(--theme-navy); }
.subnet-grid .cell.is-pod { fill: var(--theme-red); stroke: var(--theme-red); }
.subnet-grid .cell.is-spare { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-dasharray: 3 2; }
.subnet-grid .block { fill: none; stroke: var(--theme-red); stroke-width: 2; animation: subnet-grid-in 0.35s var(--theme-ease-out) both; transform-box: fill-box; transform-origin: center; }
.subnet-grid .ok { fill: none; stroke: var(--theme-red); stroke-width: 2.5; animation: subnet-grid-in 0.3s var(--theme-ease-out) both; transform-box: fill-box; transform-origin: center; }
.subnet-grid .ng { fill: none; stroke: var(--theme-gray-400); stroke-width: 2.5; stroke-linecap: round; }
</style>
