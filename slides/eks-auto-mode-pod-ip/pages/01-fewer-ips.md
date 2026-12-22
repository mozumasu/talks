---
layout: section
title: '01'
toc: IP が思ったより減る
---

# IP が思ったより減る

---
title: 検証で気づいたこと
clicks: 1
---

<p class="lead">Fargate の Pod を Auto Mode の Node で動かしたら、<em>空きの IP が思ったより減っていた</em></p>

<svg class="fig free-fig" viewBox="0 0 760 236" role="img" aria-label="同じクラスターが使う /24 のサブネット 3 つの、空きの IP の数。AZ a の 10.0.1.0/24 は空きが 210 個、AZ c の 10.0.2.0/24 は 54 個、AZ d の 10.0.3.0/24 は 214 個。AZ c だけ大きく減っている">
  <g v-for="(s, i) in [
      { cidr: '10.0.1.0/24', az: 'AZ a', used: 41, free: 210 },
      { cidr: '10.0.2.0/24', az: 'AZ c', used: 197, free: 54, hot: true },
      { cidr: '10.0.3.0/24', az: 'AZ d', used: 37, free: 214 },
    ]" :key="s.az" :transform="`translate(0 ${i * 78})`" :class="{ 'is-hot': s.hot && $clicks >= 1 }">
    <text class="cidr" x="0" y="26">{{ s.cidr }}</text>
    <text class="az" x="0" y="50">{{ s.az }}</text>
    <rect class="track" x="170" y="8" width="420" height="44" rx="6" />
    <rect class="used" x="170" y="8" :width="s.used / 251 * 420" height="44" rx="6" />
    <text class="free-l" x="612" y="24">空き</text>
    <text class="free-n" x="612" y="52">{{ s.free }}<tspan class="unit" dx="4">個</tspan></text>
  </g>
</svg>

<ul class="ip-legend free-legend">
  <li><i class="is-used"></i>使用中</li>
  <li><i></i>空き (/24 で使えるのは 251 個)</li>
</ul>

<div class="refs">

移行の全体の話: [そうだ、EKSをAuto Modeに移行しよう!](https://talks.mozumasu.com/eks-auto-mode/)

</div>

<style>
.free-fig { margin-top: 1.2rem; }
.free-fig .cidr { fill: var(--theme-text); font-size: 19px; font-weight: 700; font-family: var(--slidev-code-font-family, monospace); }
.free-fig .az { fill: var(--theme-muted); font-size: 15px; }
.free-fig .track { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.free-fig .used { fill: var(--theme-gray-500); transition: fill 0.3s var(--theme-ease-out); }
.free-fig .free-l { fill: var(--theme-muted); font-size: 14px; }
.free-fig .free-n { fill: var(--theme-text); font-size: 30px; font-weight: 700; transition: fill 0.3s var(--theme-ease-out); }
.free-fig .unit { font-size: 15px; }
.free-fig .is-hot .used { fill: var(--theme-red); }
.free-fig .is-hot .free-n, .free-fig .is-hot .cidr { fill: var(--theme-red); }
.slidev-layout .free-legend { margin: 0.8rem 0 0; padding-left: 22.4%; }
</style>

<!--
Fargate で動かしていた EKS のクラスターを、Auto Mode の Node に移す検証をしていました。移行の全体は前の発表で話しています。

検証の途中でサブネットの空きを見ると、思ったより減っていました。クラスターは /24 のサブネットを 3 つ使っています。CIDR は例の値に置き換えています。

[click] 3 つのうち 1 つだけ、空きが 54 個まで減っていました。今日はなぜこうなったのかを順に見ていきます。
-->

---
title: 同じ Pod の数で比べる
clicks: 2
---

<p class="lead">Node は Pod の数より <em>15 個ほど多く</em> IP を持っていた</p>

<svg class="fig cnt-fig" viewBox="0 0 760 286" role="img" aria-label="Pod の数と、持っている IP の数の比較。Fargate は Pod 14 個で IP 14 個。Auto Mode の c5a.large の Node は Pod 14 個で IP 29 個で、Pod の数より 15 個多い。m5.xlarge の Node は Pod 22 個で IP 39 個で、17 個多い">
  <!-- Fargate -->
  <text class="name" x="0" y="34">Fargate</text>
  <text class="sub" x="0" y="60">Pod 14 個 → IP <tspan class="num">14</tspan> 個</text>
  <rect v-for="i in 14" :key="`f${i}`" class="chip is-pod" :x="196 + (i - 1) * 14.4" y="22" width="11.5" height="34" rx="2" />
  <!-- c5a.large -->
  <g v-click="1">
    <text class="name is-am" x="0" y="124">Auto Mode <tspan class="type">c5a.large</tspan></text>
    <text class="sub" x="0" y="150">Pod 14 個 → IP <tspan class="num is-am">29</tspan> 個</text>
    <rect v-for="i in 29" :key="`c${i}`" class="chip" :class="i <= 14 ? 'is-pod' : 'is-spare'" :x="196 + (i - 1) * 14.4" y="112" width="11.5" height="34" rx="2" />
    <path class="brace" d="M398,104 v-7 h213 v7" />
    <text class="more" x="504" y="90">+15</text>
  </g>
  <!-- m5.xlarge -->
  <g v-click="2">
    <text class="name is-am" x="0" y="214">Auto Mode <tspan class="type">m5.xlarge</tspan></text>
    <text class="sub" x="0" y="240">Pod 22 個 → IP <tspan class="num is-am">39</tspan> 個</text>
    <rect v-for="i in 39" :key="`m${i}`" class="chip" :class="i <= 22 ? 'is-pod' : 'is-spare'" :x="196 + (i - 1) * 14.4" y="202" width="11.5" height="34" rx="2" />
    <path class="brace" d="M513,194 v-7 h242 v7" />
    <text class="more" x="634" y="180">+17</text>
  </g>
</svg>

<ul class="ip-legend cnt-legend">
  <li><i class="is-pod"></i>Pod の数と同じ分</li>
  <li><i class="is-spare"></i>Pod の数を超える分</li>
</ul>

<style>
.cnt-fig { margin-top: 0.4rem; }
.cnt-fig .name { fill: var(--theme-gray-700); font-size: 19px; font-weight: 700; }
.cnt-fig .name.is-am { fill: var(--theme-red); }
.cnt-fig .type { fill: var(--theme-gray-700); font-size: 14px; font-weight: 400; }
.cnt-fig .sub { fill: var(--theme-gray-700); font-size: 15px; }
.cnt-fig .num { fill: var(--theme-text); font-size: 24px; font-weight: 700; }
.cnt-fig .num.is-am { fill: var(--theme-red); }
.cnt-fig .chip.is-pod { fill: var(--theme-red); }
.cnt-fig .chip.is-spare { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.2; stroke-dasharray: 3 2; }
.cnt-fig .brace { fill: none; stroke: var(--theme-red); stroke-width: 1.5; }
.cnt-fig .more { fill: var(--theme-red); font-size: 18px; font-weight: 700; text-anchor: middle; }
.slidev-layout .cnt-legend { margin-top: 0.5rem; padding-left: 26%; }
</style>

<!--
まず数え方の違いです。Fargate は Pod ごとに ENI を 1 つ持ちます。Pod が 14 個なら、IP も 14 個です。

[click] Auto Mode の Node を見ると、c5a.large の Node は Pod 14 個に対して IP を 29 個持っていました。15 個多いです。

[click] m5.xlarge の Node は Pod 22 個に対して 39 個でした。こちらは 17 個多いです。

どちらも検証のクラスターで数えた値です。Pod の数より 15 個ほど多く持つ、と覚えておいてください。

未確認: Fargate が 1 Pod に 1 IP であることは実測の値。AWS のドキュメントには「Pod は ENI をほかの Pod と共有しない」とあるが、1 Pod に 1 IP と書いた文は見つけていない。29 個と 39 個に Node 自身の IP が入っているかは、元の記録から分からない。
-->

---
title: なぜ多く持つのか
clicks: 2
---

<p class="lead">Pod を<em>すぐ起動できる</em>ように、IP を前もって取っておく</p>

<svg class="fig warm-fig" viewBox="0 0 760 256" role="img" aria-label="IP の行き来。サブネットの空きから、Node が前もって IP を取る。Pod ができると、その中から割り当てる。Pod が消えると、IP はしばらく Node が持ったままになり (cooldown)、期限が過ぎるとサブネットに返る">
  <defs>
    <marker id="warm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="box" x="4" y="30" width="170" height="76" rx="10" />
  <text class="box-t" x="89" y="62">サブネットの</text>
  <text class="box-t" x="89" y="86">空き</text>
  <path class="flow is-red" d="M174,68 H266" marker-end="url(#warm-arrow)" />
  <text class="flow-t is-red" x="221" y="54">前もって取る</text>
  <text class="box-k" x="365" y="18">warm pool</text>
  <rect class="box is-red" x="270" y="30" width="190" height="76" rx="10" />
  <text class="box-t is-red" x="365" y="62">Node が持つ IP</text>
  <text class="box-s" x="365" y="86">まだ Pod に割り当てていない</text>
  <path class="flow" d="M460,68 H576" marker-end="url(#warm-arrow)" />
  <text class="flow-t" x="518" y="54">Pod ができる</text>
  <rect class="box is-pod" x="578" y="30" width="178" height="76" rx="10" />
  <text class="box-t is-white" x="667" y="74">Pod が使う IP</text>
  <!-- Pod が消えたあと -->
  <g v-click="1">
    <path class="flow" d="M667,106 V200 H462" marker-end="url(#warm-arrow)" />
    <text class="flow-t" x="572" y="188">Pod が消える</text>
    <rect class="box is-wait" x="270" y="164" width="190" height="72" rx="10" />
    <text class="box-t" x="365" y="194">しばらく持ったまま</text>
    <text class="box-s" x="365" y="218">cooldown pool</text>
  </g>
  <g v-click="2">
    <path class="flow" d="M270,200 H89 V108" marker-end="url(#warm-arrow)" />
    <text class="flow-t" x="180" y="188">期限が過ぎたら返す</text>
  </g>
</svg>

<div class="refs">

参考: [Learn about VPC Networking and Load Balancing in EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html)

</div>

<style>
.warm-fig { margin-top: 0.8rem; }
.warm-fig .box { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.warm-fig .box.is-red { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-dasharray: 6 4; }
.warm-fig .box.is-pod { fill: var(--theme-red); stroke: var(--theme-red); }
.warm-fig .box.is-wait { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-dasharray: 6 4; }
.warm-fig .box-t { fill: var(--theme-text); font-size: 18px; font-weight: 700; text-anchor: middle; }
.warm-fig .box-t.is-red { fill: var(--theme-red); }
.warm-fig .box-t.is-white { fill: #fff; }
.warm-fig .box-s { fill: var(--theme-gray-700); font-size: 13px; text-anchor: middle; }
.warm-fig .box-k { fill: var(--theme-red); font-size: 17px; font-weight: 700; text-anchor: middle; }
.warm-fig .flow { fill: none; stroke: var(--theme-gray-700); stroke-width: 2; }
.warm-fig .flow.is-red { stroke: var(--theme-red); stroke-width: 3; }
.warm-fig .flow-t { fill: var(--theme-gray-700); font-size: 14px; text-anchor: middle; }
.warm-fig .flow-t.is-red { fill: var(--theme-red); font-weight: 700; }
</style>

<!--
なぜ多く持つのか。Auto Mode は Pod をすぐ起動できるように、IP を前もって取っておきます。ドキュメントでは warm pool と呼ばれています。Pod ができると、その中から割り当てます。

[click] Pod が消えても、IP はすぐには返りません。しばらく Node が持ったままになります。ドキュメントでは cooldown pool と呼ばれています。

[click] 期限が過ぎると、サブネットに返ります。

Pod を速く起動できる代わりに、サブネットの空きは先に減ります。

未確認: 前もって何個取るかと、cooldown の長さは、ドキュメントに書かれていない。「15 個ほど多い」は実測の値。
-->
