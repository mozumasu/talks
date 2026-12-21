<script setup lang="ts">
import { computed } from 'vue'
import { useIsSlideActive } from '@slidev/client'
import { scenes, toLines } from '../scenes.js'

// テンプレートを上から 1 段ずつ読み、出力ができていく様子を描く。
// 左に values などの入力とテンプレート、右に出力を並べる。at ($clicks) で場面を進め、
// いま読んでいる行を目立たせ、値を入力から出力まで飛ばす。場面の中身は scenes.js に書く
const { name, at = 0 } = defineProps<{ name: string, at?: number }>()

// 文字は等幅で、1 文字の幅を textLength で固定する。行と桁から座標を計算できるようにするため
const CW = 9.6
const LH = 24
const HEAD = 26
const PAD_X = 14
const PAD_Y = 8
const GAP = 10
const LEFT_W = 478
const RIGHT_X = 512
const RIGHT_W = 348
const W = RIGHT_X + RIGHT_W

const scene = scenes[name]
const stepAt = (i: number) => scene.steps[Math.max(0, Math.min(i, scene.steps.length - 1))]
const step = computed(() => stepAt(at))

const paneLines = (s: any) => scene.panes.map((p: any, i: number) => toLines(s.panes?.[i] ?? p.code))
const outLines = (s: any): string[] =>
  typeof s.out === 'number' ? toLines(scene.out).slice(0, s.out) : s.out ? toLines(s.out) : []

// ファイルごとの箱の位置。場面で行数が変わっても箱が動かないよう、いちばん長い中身に合わせる
const panes = computed(() => {
  let y = 0
  return scene.panes.map((p: any, i: number) => {
    const rows = Math.max(...scene.steps.map((s: any) => toLines(s.panes?.[i] ?? p.code).length))
    const box = { title: p.title, y, h: HEAD + PAD_Y * 2 + rows * LH, lines: paneLines(step.value)[i] }
    y += box.h + GAP
    return box
  })
})

const outRows = Math.max(...scene.steps.map((s: any) => outLines(s).length + (s.err ? toLines(s.err).length + 1 : 0)))
const H = computed(() => {
  const last = panes.value[panes.value.length - 1]
  return Math.max(last.y + last.h, HEAD + PAD_Y * 2 + outRows * LH)
})

const lineY = (paneY: number, row: number) => paneY + HEAD + PAD_Y + row * LH

// 1 行を、字下げと、{{ }} かどうかで色を変える部分に分ける
const parts = (line: string) => {
  const indent = line.length - line.trimStart().length
  const text = line.trimStart()
  return {
    indent,
    len: text.length,
    segs: text.split(/(\{\{.*?\}\})/).filter(Boolean).map(t => ({ t, act: t.startsWith('{{') })),
  }
}

const out = computed(() => {
  const prev = at > 0 ? outLines(stepAt(at - 1)) : outLines(step.value)
  const indent = (l: string) => l.length - l.trimStart().length
  return outLines(step.value).map((line, i) => {
    // 字下げだけが変わった行は、出し直さずに横へずらす
    const moved = prev[i] !== undefined && prev[i] !== line && prev[i].trim() === line.trim()
    return { line, isNew: prev[i] !== line && !moved, shift: moved ? (indent(prev[i]) - indent(line)) * CW : 0 }
  })
})
const err = computed(() => (step.value.err ? toLines(step.value.err) : []))
const hasFly = computed(() => !!step.value.fly?.length)

// 値が入力の行から出力の行まで飛ぶ。着く位置に置き、入力の位置からの差を CSS の変数で渡す
const flies = computed(() => (step.value.fly ?? []).map((f: any) => {
  const [p, row] = f.from
  const src = panes.value[p]
  const show = f.show ?? f.text
  const sx = PAD_X + Math.max(0, src.lines[row].lastIndexOf(f.text)) * CW
  const sy = lineY(src.y, row)
  const dx = RIGHT_X + PAD_X + Math.max(0, outLines(step.value)[f.to].indexOf(show)) * CW
  const dy = lineY(0, f.to)
  return { show, x: dx, y: dy, w: show.length * CW, from: `${sx - dx}px, ${sy - dy}px` }
}))

const active = useIsSlideActive()
</script>

<template>
  <div class="tpl-run" :class="{ 'is-active': active }">
    <svg :viewBox="`0 -2 ${W} ${H + 4}`" role="img" :aria-label="`${scene.panes.map((p: any) => p.title).join(' と ')} から、helm template の出力ができるまで`">
      <g v-for="(p, pi) in panes" :key="pi">
        <rect class="pane" x="0" :y="p.y" :width="LEFT_W" :height="p.h" rx="8" />
        <text class="pane-title" :x="PAD_X" :y="p.y + 18">{{ p.title }}</text>
        <g v-for="row in (step.hl?.[pi] ?? [])" :key="`${at}-${row}`" class="hl">
          <rect x="0" :y="lineY(p.y, row)" :width="LEFT_W" :height="LH" />
          <rect class="hl-bar" x="0" :y="lineY(p.y, row)" width="5" :height="LH" />
        </g>
        <template v-for="(line, row) in p.lines" :key="row">
          <text
            v-if="line.trim()" class="code"
            :x="PAD_X + parts(line).indent * CW" :y="lineY(p.y, row) + 17"
            :textLength="parts(line).len * CW" lengthAdjust="spacing"
          ><tspan v-for="(s, si) in parts(line).segs" :key="si" :class="{ act: s.act }">{{ s.t }}</tspan></text>
        </template>
      </g>

      <!-- 矢じりは marker にしない。同じ id の marker が隠れたスライドにもあると、描かれない -->
      <path class="flow" :d="`M${LEFT_W + 6},${H / 2} H${RIGHT_X - 16}`" />
      <path class="flow-head" :d="`M${RIGHT_X - 20},${H / 2 - 8} L${RIGHT_X - 5},${H / 2} L${RIGHT_X - 20},${H / 2 + 8} z`" />

      <rect class="pane is-out" :x="RIGHT_X" y="0" :width="RIGHT_W" :height="H" rx="8" />
      <text class="pane-title" :x="RIGHT_X + PAD_X" y="18">出力 (helm template)</text>
      <g :key="at">
        <template v-for="(o, row) in out" :key="row">
          <text
            v-if="o.line.trim()" class="code" :class="{ 'is-new': o.isNew, 'is-late': hasFly, 'is-shift': o.shift }" :style="{ '--shift': `${o.shift}px` }"
            :x="RIGHT_X + PAD_X + parts(o.line).indent * CW" :y="lineY(0, row) + 17"
            :textLength="parts(o.line).len * CW" lengthAdjust="spacing"
          >{{ o.line.trimStart() }}</text>
          <text
            v-if="scene.newline" class="code nl" :class="{ 'is-new': o.isNew }"
            :x="RIGHT_X + PAD_X + o.line.length * CW + 4" :y="lineY(0, row) + 17"
          >↵</text>
        </template>
        <text
          v-for="(line, row) in err" :key="`e${row}`" class="code err is-new"
          :x="RIGHT_X + PAD_X" :y="lineY(0, (out.length ? out.length + 1 : 0) + row) + 17"
          :textLength="line.length * CW" lengthAdjust="spacing"
        >{{ line }}</text>
        <g v-for="(f, fi) in flies" :key="fi" class="fly" :style="{ '--from': f.from }">
          <rect :x="f.x - 4" :y="f.y + 1" :width="f.w + 8" :height="LH - 2" rx="5" />
          <text class="code" :x="f.x" :y="f.y + 17" :textLength="f.w" lengthAdjust="spacing">{{ f.show }}</text>
        </g>
      </g>
    </svg>
    <p :key="at" class="tpl-note" v-html="step.note" />
  </div>
</template>

<style scoped>
.tpl-run {
  margin-top: 0.5rem;
}

svg {
  display: block;
  width: 100%;
  max-height: 21.5rem;
}

.pane {
  fill: var(--theme-gray-50);
}

.pane.is-out {
  fill: #fff;
  stroke: var(--theme-navy);
  stroke-width: 2;
}

.pane-title {
  fill: var(--theme-muted);
  font-size: 13px;
  font-weight: 700;
}

.code {
  fill: var(--theme-navy);
  font-family: var(--slidev-code-font-family, ui-monospace, Menlo, monospace);
  font-size: 16px;
  white-space: pre;
}

.code .act {
  fill: var(--theme-red-700);
  font-weight: 700;
}

.code.nl {
  fill: var(--theme-gray-400);
}

.code.err {
  fill: var(--theme-red);
  font-weight: 700;
}

.hl rect {
  fill: var(--theme-red-50);
}

.hl .hl-bar {
  fill: var(--theme-red);
}

.flow {
  fill: none;
  stroke: var(--theme-gray-500);
  stroke-width: 2.5;
}

.flow-head {
  fill: var(--theme-gray-500);
}

/* 表示されたときに再生されるよう、transition ではなく animation で書く */
.is-active .hl {
  animation: tpl-fade 0.3s var(--theme-ease-out);
}

.is-active .code.is-new {
  animation: tpl-rise 0.4s var(--theme-ease-out) both;
}

/* 値が飛んで着くのを待ってから、行を出す */
.is-active .code.is-new.is-late {
  animation-delay: 0.5s;
}

.fly rect {
  fill: var(--theme-red);
}

.fly .code {
  fill: #fff;
  font-weight: 700;
}

.fly {
  opacity: 0;
}

.is-active .fly {
  animation: tpl-fly 0.9s var(--theme-ease-in-out) both;
}

.is-active .code.is-shift {
  animation: tpl-shift 0.6s var(--theme-ease-in-out) both;
}

@keyframes tpl-shift {
  from {
    transform: translateX(var(--shift));
  }
}

@keyframes tpl-fade {
  from {
    opacity: 0;
  }
}

@keyframes tpl-rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@keyframes tpl-fly {
  0% {
    opacity: 0;
    transform: translate(var(--from));
  }

  15% {
    opacity: 1;
    transform: translate(var(--from));
  }

  70% {
    opacity: 1;
    transform: translate(0, 0);
  }

  100% {
    opacity: 0;
    transform: translate(0, 0);
  }
}

.tpl-note {
  min-height: 3.6rem;
  margin: 0.6rem 0 0;
  font-size: var(--theme-font-size-body);
  font-weight: 700;
}

.is-active .tpl-note {
  animation: tpl-rise 0.4s var(--theme-ease-out);
}

.tpl-note :deep(code) {
  padding: 0.1em 0.35em;
  border-radius: var(--theme-radius-sm);
  background: var(--theme-gray-50);
  color: var(--theme-red-700);
  font-size: 0.95em;
}

/* マーカー。文字の下半分に、左から引く */
.tpl-note :deep(mark) {
  background: linear-gradient(transparent 55%, color-mix(in srgb, var(--theme-red) 28%, transparent) 55%) no-repeat left / 100% 100%;
  color: inherit;
}

.is-active .tpl-note :deep(mark) {
  animation: tpl-mark 0.6s 0.4s var(--theme-ease-out) both;
}

@keyframes tpl-mark {
  from {
    background-size: 0% 100%;
  }
}

/* 関数の引数を役割ごとに色で分け、下に役割の名前を添える */
.tpl-note :deep(.parts) {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  margin-bottom: 0.4rem;
}

.tpl-note :deep(.parts > span) {
  display: grid;
  gap: 0.15rem;
  justify-items: center;
}

.tpl-note :deep(.parts code) {
  padding: 0.15em 0.5em;
  font-size: 1.05em;
  font-weight: 700;
}

.tpl-note :deep(.parts i) {
  font-size: var(--theme-font-size-caption);
  font-style: normal;
}

.tpl-note :deep(.parts .is-key code) {
  background: var(--theme-navy);
  color: #fff;
}

.tpl-note :deep(.parts .is-default code) {
  background: var(--theme-red);
  color: #fff;
}

.tpl-note :deep(.parts .is-map code) {
  background: var(--theme-gray-700);
  color: #fff;
}

.tpl-note :deep(.parts .is-key i) {
  color: var(--theme-navy);
}

.tpl-note :deep(.parts .is-default i) {
  color: var(--theme-red);
}

.tpl-note :deep(.parts .is-map i) {
  color: var(--theme-gray-700);
}

.tpl-note :deep(small) {
  display: block;
  color: var(--theme-muted);
  font-size: var(--theme-font-size-caption);
  font-weight: 400;
}

.tpl-note :deep(.chain) {
  margin-left: 0.75rem;
  padding: 0.15em 0.7em;
  border-radius: var(--theme-radius-pill);
  background: var(--theme-navy);
  color: #fff;
  font-family: var(--slidev-code-font-family, ui-monospace, Menlo, monospace);
  font-weight: 400;
}

.tpl-note :deep(.chain b) {
  color: #ffd6d6;
}
</style>
