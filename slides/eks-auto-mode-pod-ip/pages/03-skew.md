---
layout: section
title: '03'
toc: AZ の偏りと移行の途中
---

# AZ の偏りと移行の途中

---
title: Node 6 台が 1 つの AZ にいた
clicks: 1
---

<p class="lead">サブネットは AZ ごと。<em>Node が寄ると、そのサブネットだけ減る</em></p>

<svg class="fig az-fig" viewBox="0 0 760 262" role="img" aria-label="3 つの AZ のサブネットと Node の置かれ方。Node 6 台は全部 AZ c にあり、AZ c のサブネットだけ空きが 54 個まで減っている。AZ a は 210 個、AZ d は 214 個">
  <g v-for="(s, i) in [
      { az: 'AZ a', cidr: '10.0.1.0/24', nodes: 0, free: 210 },
      { az: 'AZ c', cidr: '10.0.2.0/24', nodes: 6, free: 54 },
      { az: 'AZ d', cidr: '10.0.3.0/24', nodes: 0, free: 214 },
    ]" :key="s.az" :transform="`translate(${i * 262} 0)`" :class="{ 'is-hot': s.nodes > 0 && $clicks >= 1 }">
    <rect class="az" x="1" y="1" width="234" height="260" rx="12" />
    <text class="az-t" x="16" y="30">{{ s.az }}</text>
    <text class="az-c" x="220" y="30">{{ s.cidr }}</text>
    <!-- Node -->
    <template v-if="s.nodes > 0">
      <g v-for="n in s.nodes" :key="n" v-click="1">
        <rect class="node" :x="20 + ((n - 1) % 3) * 68" :y="50 + Math.floor((n - 1) / 3) * 58" width="58" height="48" rx="7" />
        <text class="node-t" :x="49 + ((n - 1) % 3) * 68" :y="74 + Math.floor((n - 1) / 3) * 58">Node</text>
      </g>
    </template>
    <text v-else class="none" x="118" y="108">Node 0 台</text>
    <!-- 空きの数 -->
    <rect class="track" x="16" y="182" width="204" height="18" rx="5" />
    <rect class="used" x="16" y="182" :width="(251 - s.free) / 251 * 204" height="18" rx="5" />
    <text class="free" x="16" y="240">空き <tspan class="free-n">{{ s.free }}</tspan> 個</text>
  </g>
</svg>

<style>
.az-fig { margin-top: 0.4rem; }
.az-fig .az { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.5; transition: stroke 0.3s var(--theme-ease-out); }
.az-fig .az-t { fill: var(--theme-gray-700); font-size: 19px; font-weight: 700; }
.az-fig .az-c { fill: var(--theme-muted); font-size: 14px; text-anchor: end; font-family: var(--slidev-code-font-family, monospace); }
.az-fig .node { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; }
.az-fig .node-t { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.az-fig .none { fill: var(--theme-muted); font-size: 16px; text-anchor: middle; }
.az-fig .track { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.2; }
.az-fig .used { fill: var(--theme-gray-500); transition: fill 0.3s var(--theme-ease-out); }
.az-fig .free { fill: var(--theme-gray-700); font-size: 16px; }
.az-fig .free-n { fill: var(--theme-text); font-size: 30px; font-weight: 700; transition: fill 0.3s var(--theme-ease-out); }
.az-fig .is-hot .az { stroke: var(--theme-red); stroke-width: 2.5; }
.az-fig .is-hot .used { fill: var(--theme-red); }
.az-fig .is-hot .free-n, .az-fig .is-hot .az-t { fill: var(--theme-red); }
</style>

<!--
最初に見た、1 つだけ空きが少ないサブネットの話に戻ります。

サブネットは AZ ごとに分かれています。空きの数もサブネットごとに別です。

[click] 検証のクラスターでは、Node 6 台が全部 AZ c にいました。Node は 1 台で 30 個から 40 個の IP を持つので、AZ c のサブネットだけ、空きが 54 個まで減っていました。

3 つのサブネットを合計すると空きは十分あります。それでも、Node が 1 つの AZ に寄ると、そのサブネットから先に足りなくなります。

未確認: Node が AZ c に寄った理由は調べていない。
-->

---
title: 全部移すとどれくらい使う?
clicks: 2
---

<svg class="fig est-fig" viewBox="0 0 760 252" role="img" aria-label="3 つのサブネットで使える約 750 個に対する IP の数。Fargate のままだと Pod 99 個で IP 99 個。全部 Node に移すと、Node 10 から 16 台で約 280 から 390 個の見積もり。移している途中は、Fargate の残りの Pod と Node の両方が IP を持つ">
  <defs>
    <pattern id="est-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="8" fill="var(--theme-red-50)" />
      <rect width="3" height="8" fill="var(--theme-red-300)" />
    </pattern>
  </defs>
  <text class="total" x="740" y="16">3 つのサブネットの合計 約 750 個</text>
  <!-- Fargate のまま -->
  <text class="name" x="0" y="50">Fargate のまま</text>
  <text class="sub" x="0" y="72">Pod 99 個</text>
  <rect class="track" x="180" y="30" width="560" height="44" rx="6" />
  <rect class="bar is-gray" x="180" y="30" width="74" height="44" rx="6" />
  <text class="val" x="266" y="53">IP 99 個</text>
  <!-- 全部 Node に移す -->
  <g v-click="1">
    <text class="name is-red" x="0" y="124">全部 Node に移す</text>
    <text class="sub" x="0" y="146">Node 10〜16 台</text>
    <rect class="track" x="180" y="104" width="560" height="44" rx="6" />
    <rect class="bar is-range" x="180" y="104" width="290" height="44" rx="6" />
    <rect class="bar is-red" x="180" y="104" width="208" height="44" rx="6" />
    <text class="val is-red" x="482" y="127">約 280〜390 個 (見積もり)</text>
  </g>
  <!-- 移している途中 -->
  <g v-click="2">
    <text class="name" x="0" y="200">移している途中</text>
    <text class="sub" x="0" y="222">両方が IP を持つ</text>
    <rect class="part is-gray" x="180" y="180" width="190" height="44" rx="6" />
    <text class="part-t" x="275" y="202">Fargate の残りの Pod</text>
    <text class="plus" x="388" y="202">＋</text>
    <rect class="part is-red" x="406" y="180" width="190" height="44" rx="6" />
    <text class="part-t is-white" x="501" y="202">Node が持つ IP</text>
  </g>
</svg>

<p v-click="2" class="est-done">運用中は収まる見込み。サブネットは変えずに、<em>空きを見ながら移す</em></p>

<style>
.est-fig { margin-top: 0.6rem; }
.est-fig .total { fill: var(--theme-muted); font-size: 14px; text-anchor: end; }
.est-fig .name { fill: var(--theme-gray-700); font-size: 18px; font-weight: 700; }
.est-fig .name.is-red { fill: var(--theme-red); }
.est-fig .sub { fill: var(--theme-gray-700); font-size: 14px; }
.est-fig .track { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.2; }
.est-fig .bar.is-gray { fill: var(--theme-gray-500); }
.est-fig .bar.is-red { fill: var(--theme-red); }
.est-fig .bar.is-range { fill: url(#est-hatch); }
.est-fig .val { fill: var(--theme-text); font-size: 18px; font-weight: 700; dominant-baseline: central; }
.est-fig .val.is-red { fill: var(--theme-red); }
.est-fig .part.is-gray { fill: var(--theme-gray-100); }
.est-fig .part.is-red { fill: var(--theme-red); }
.est-fig .part-t { fill: var(--theme-text); font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.est-fig .part-t.is-white { fill: #fff; }
.est-fig .plus { fill: var(--theme-gray-700); font-size: 20px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.slidev-layout .est-done { margin: 1rem 0 0; font-size: 1.25rem; font-weight: 700; }
</style>

<!--
では、全部の Pod を Node に移すと、IP はどれくらい要るのか。見積もりました。

移す先のクラスターには Pod が 99 個あります。Fargate のままなら、IP は 99 個です。3 つのサブネットで使える IP は、合わせて約 750 個です。

[click] 全部 Node に移すと、Node は 10 台から 16 台になります。Node が持つ IP は約 280 個から 390 個の見積もりです。Fargate のときの 3 倍から 4 倍です。同じサブネットを使うほかのクラスターの分を足しても、全体の 45% から 62% に収まります。

[click] 気をつけるのは移している途中です。まだ Fargate に残っている Pod と、新しい Node の両方が IP を持ちます。

運用中は収まる見込みなので、サブネットの設計は変えません。その代わり、空きを見ながら移します。そのために、空きの IP を監視することにしました。
-->
