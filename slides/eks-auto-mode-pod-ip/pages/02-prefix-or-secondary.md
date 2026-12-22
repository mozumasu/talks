---
layout: section
title: '02'
toc: prefix のはずが 1 個ずつ
---

# prefix のはずが 1 個ずつ

---
title: ENI が IP を持つ 2 つの形
clicks: 1
---

<p class="lead">Node は ENI (Elastic Network Interface) に IP を付けて、Pod に配る</p>

<svg class="fig eni-fig" viewBox="0 0 760 262" role="img" aria-label="ENI が Pod 用の IP を持つ 2 つの形。secondary IP は、IP を 1 個ずつ (/32) 付ける。prefix は、連続した 16 個のまとまり (/28) を 1 つ付ける">
  <!-- secondary IP -->
  <text class="head" x="0" y="24">secondary IP</text>
  <text class="head-s" x="140" y="24">1 個ずつ (/32)</text>
  <rect class="eni" x="0" y="40" width="350" height="216" rx="12" />
  <text class="eni-t" x="16" y="66">ENI</text>
  <rect class="ip is-node" x="16" y="80" width="150" height="34" rx="6" />
  <text class="ip-t is-white" x="91" y="98">10.0.2.5</text>
  <text class="ip-n" x="178" y="98">ENI 自身の IP</text>
  <g v-for="(a, i) in ['10.0.2.37', '10.0.2.52', '10.0.2.90', '10.0.2.141', '10.0.2.203', '10.0.2.218']" :key="a">
    <rect class="ip is-pod" :x="16 + (i % 2) * 162" :y="128 + Math.floor(i / 2) * 42" width="150" height="34" rx="6" />
    <text class="ip-t is-white" :x="91 + (i % 2) * 162" :y="146 + Math.floor(i / 2) * 42">{{ a }}</text>
  </g>
  <!-- prefix -->
  <g v-click="1">
    <text class="head is-red" x="410" y="24">prefix</text>
    <text class="head-s" x="482" y="24">16 個のまとまり (/28)</text>
    <rect class="eni" x="410" y="40" width="350" height="216" rx="12" />
    <text class="eni-t" x="426" y="66">ENI</text>
    <rect class="ip is-node" x="426" y="80" width="150" height="34" rx="6" />
    <text class="ip-t is-white" x="501" y="98">10.0.2.5</text>
    <text class="ip-n" x="588" y="98">ENI 自身の IP</text>
    <rect class="pfx" x="426" y="128" width="318" height="112" rx="8" />
    <text class="pfx-t" x="442" y="154">10.0.2.16/28</text>
    <rect v-for="i in 16" :key="i" class="ip is-pod" :x="442 + ((i - 1) % 8) * 36" :y="166 + Math.floor((i - 1) / 8) * 32" width="30" height="24" rx="4" />
  </g>
</svg>

<div class="refs">

参考: [Prefix mode for Linux (Amazon EKS Best Practices Guide)](https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html)

</div>

<style>
.eni-fig { margin-top: 0.4rem; }
.eni-fig .head { fill: var(--theme-gray-700); font-size: 20px; font-weight: 700; }
.eni-fig .head.is-red { fill: var(--theme-red); }
.eni-fig .head-s { fill: var(--theme-gray-700); font-size: 15px; }
.eni-fig .eni { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.eni-fig .eni-t { fill: var(--theme-gray-700); font-size: 15px; font-weight: 700; }
.eni-fig .ip.is-node { fill: var(--theme-navy); }
.eni-fig .ip.is-pod { fill: var(--theme-red); }
.eni-fig .ip-t { font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; font-family: var(--slidev-code-font-family, monospace); }
.eni-fig .ip-t.is-white { fill: #fff; }
.eni-fig .ip-n { fill: var(--theme-gray-700); font-size: 14px; dominant-baseline: central; }
.eni-fig .pfx { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.eni-fig .pfx-t { fill: var(--theme-red); font-size: 16px; font-weight: 700; font-family: var(--slidev-code-font-family, monospace); }
</style>

<!--
ここで用語を 2 つ押さえます。Node は ENI というネットワークインターフェースに IP を付けて、それを Pod に配ります。

付け方は 2 つあります。1 つ目は secondary IP です。IP を 1 個ずつ付けます。

[click] 2 つ目は prefix です。連続した 16 個のまとまり、つまり /28 を 1 つ付けます。1 回で 16 個の IP が手に入ります。

アドレスは説明のための例です。
-->

---
title: 既定は /28 のまとまりで取る
clicks: 2
---

<div class="grid-side">
<SubnetGrid
  :scene="$clicks >= 2 ? 'prefix17' : 'prefix3'"
  :hide="$clicks >= 1 ? '' : 'pw'"
  :boxed="$clicks >= 2 ? [1, 2] : $clicks >= 1 ? [1] : []"
  label="/24 のサブネットを 16 × 16 のマスで描いた図。横 1 行が /28 の 1 ブロック。Node ができると /28 を 1 行まるごと取り、Pod が 16 個を超えると次の 1 行を取る"
/>
<div class="side">
  <p class="side-h">/24 のサブネット</p>
  <p class="side-k">1 マス = IP 1 個<br>横 1 行 = <em>/28</em> (16 個)</p>
  <p v-click="1" class="side-p">Node ができると<br><em>/28 を 1 つ</em>まるごと取る</p>
  <p v-click="2" class="side-p">Pod が 16 個を超えると<br><em>次の /28</em> を取る</p>
  <ul class="ip-legend">
    <li><i class="is-node"></i>Node 自身の IP</li>
    <li><i class="is-pod"></i>Pod が使う IP</li>
    <li><i class="is-spare"></i>取ったが、まだ使っていない IP</li>
    <li><i class="is-reserved"></i>AWS の予約</li>
  </ul>
</div>
</div>

<div class="refs">

参考: [Create a Node Class for Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/create-node-class.html)

</div>


<!--
Auto Mode の既定は prefix です。図で見ます。

これは /24 のサブネットです。1 マスが IP 1 個で、横 1 行が /28、つまり 16 個のまとまりです。グレーのマスは AWS が予約している IP です。

[click] Node ができると、/28 を 1 つまるごと取ります。Pod が 3 個でも、16 個ぶんが埋まります。

[click] Pod が 16 個を超えると、次の /28 を取ります。

ドキュメントには、Node ごとに最初に /28 を 1 つ取り、足りなくなると次の /28 を足す、とあります。
-->

---
title: ところが実際は 1 個ずつ取っていた
clicks: 1
---

<p class="lead">Node の ENI を見ると、<em>prefix は 1 つも無かった</em></p>

<div class="two-grids">
  <figure>
    <figcaption>思っていた形</figcaption>
    <SubnetGrid scene="prefix14" :boxed="[1]" label="思っていた形。Node が /28 を 1 行まるごと持ち、その中の 14 個を Pod が使う" />
    <p>/28 のまとまりで持つ</p>
  </figure>
  <figure v-click="1">
    <figcaption class="is-red">実際の Node (c5a.large)</figcaption>
    <SubnetGrid scene="secondary" label="実際の形。ほかの ENI が散らばったサブネットのすき間に、Node の IP が 1 個ずつ 29 個入っている。/28 のまとまりは無い" />
    <p><em>secondary IP (/32) が 29 個</em></p>
  </figure>
</div>

<ul class="ip-legend two-legend">
  <li><i class="is-pod"></i>Pod が使う IP</li>
  <li><i class="is-spare"></i>Node が持つ、そのほかの IP</li>
  <li><i class="is-used"></i>ほかの ENI</li>
</ul>

<style>
.two-grids { display: grid; grid-template-columns: 16.5rem 16.5rem; justify-content: center; gap: 4rem; }
.slidev-layout .two-grids figure { margin: 0; }
.slidev-layout .two-grids figcaption { margin-bottom: 0.4rem; color: var(--theme-gray-700); font-size: 1rem; font-weight: 700; }
.slidev-layout .two-grids figcaption.is-red { color: var(--theme-red); }
.slidev-layout .two-grids p { margin: 0.4rem 0 0; font-size: 1rem; text-align: center; }
.slidev-layout .two-legend { justify-content: center; margin-top: 0.5rem; }
</style>

<!--
ところが、検証のクラスターの Node は違いました。

左が思っていた形です。/28 のまとまりを持ち、その中から Pod に配ります。

[click] 右が実際の Node です。ENI を見ると、prefix は 1 つも無く、secondary IP が 29 個並んでいました。サブネットのすき間に、1 個ずつ入っている形です。

マスの位置はイメージです。29 個という数は実測です。
-->

---
title: ドキュメントに書いてあった
clicks: 1
---

<blockquote class="doc-quote">
  <p lang="en">When pod subnet <em>fragmentation</em> is detected, Auto Mode provisions <em>secondary IP addresses (/32)</em>.</p>
  <footer>Pod のサブネットの<em>断片化</em>を検知すると、Auto Mode は secondary IP (/32) を割り当てる</footer>
</blockquote>

<p v-click="1" class="doc-next">断片化とは?</p>

<div class="refs">

出典: [Learn about VPC Networking and Load Balancing in EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html)

</div>

<!--
理由は Auto Mode のネットワークのドキュメントに書いてありました。

Pod のサブネットの断片化を検知すると、Auto Mode は secondary IP、つまり /32 を割り当てる、とあります。prefix が取れないときは、1 個ずつ取る形に自動で切り替わります。

[click] では、断片化とは何でしょうか。
-->

---
title: 空きはあるのに /28 が取れない
clicks: 2
---

<div class="grid-side frag">
<div>
<SubnetGrid
  scene="azA"
  :hide="$clicks >= 1 ? '' : 'u'"
  :judge="$clicks >= 2"
  room
  label="断片化したサブネット。使用中の IP 41 個が全体に散らばり、どの行にも 1 個以上ある。空きの IP は 210 個あるが、16 個まるごと空いている行は 1 つも無い"
/>
<p class="fig-note">数は実測。どのマスが埋まっているかはイメージ</p>
</div>
<div class="side">
  <p class="side-k">/28 は<em>連続した 16 個</em>。<br>1 個でも使われていると取れない</p>
  <div v-click="1" class="stat">
    <span>Fargate の Pod などの ENI が<br>全体に散らばっている</span>
    <b>空きの IP<strong>210</strong>個</b>
  </div>
  <div v-click="2" class="stat is-red">
    <b>空いている /28<strong>0</strong>個</b>
  </div>
</div>
</div>

<div class="refs">

参考: [Prefix mode for Linux (Amazon EKS Best Practices Guide)](https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html)

</div>

<style>
.slidev-layout .frag .stat { margin-top: 1.1rem; }
.slidev-layout .frag .stat span { display: block; color: var(--theme-gray-700); font-size: 0.95rem; line-height: 1.5; }
.slidev-layout .frag .stat b { display: flex; align-items: baseline; gap: 0.6rem; font-size: 1.3rem; }
.slidev-layout .frag .stat strong { font-size: 3.4rem; line-height: 1.1; }
.slidev-layout .frag .stat.is-red b { color: var(--theme-red); }
</style>

<!--
断片化を図で見ます。さきほどと同じ、/24 のサブネットです。

/28 は連続した 16 個のまとまりです。この図では横 1 行です。1 個でも使われていると、その行は /28 として取れません。

[click] ここに、Fargate の Pod などの ENI を置きます。検証のサブネットでは 41 個の ENI が全体に散らばっていました。空きの IP は 210 個あります。

[click] ところが、行ごとに見ると、まるごと空いている行は 1 つもありません。空きの IP は 210 個あるのに、空いている /28 は 0 個です。これが断片化です。

未確認: AWS が予約している IP を含む行 (最初と最後) が prefix に使えないことは、一次の資料で確かめていない。空いている /28 の数 (0、0、2) は実測の値。
-->

---
title: 3 つのサブネットを数えた
---

<p class="lead">空きの数が<em>多くても</em>、/28 が取れるとは限らない</p>

<div class="three-grids">
  <figure v-for="s in [
      { az: 'AZ a', scene: 'azA', free: 210, blocks: 0 },
      { az: 'AZ c', scene: 'azC', free: 54, blocks: 0 },
      { az: 'AZ d', scene: 'azD', free: 214, blocks: 2 },
    ]" :key="s.az">
    <figcaption>{{ s.az }}</figcaption>
    <SubnetGrid :scene="s.scene" judge :label="`${s.az} のサブネット。空きの IP は ${s.free} 個、まるごと空いている /28 は ${s.blocks} 個`" />
    <p>空きの IP <b>{{ s.free }}</b> 個</p>
    <p>空いている /28 <b :class="{ 'is-red': s.blocks === 0 }">{{ s.blocks }}</b> 個</p>
  </figure>
</div>

<p class="fig-note three-note">数は実測。どのマスが埋まっているかはイメージ</p>

<style>
.three-grids { display: grid; grid-template-columns: repeat(3, 15rem); justify-content: center; gap: 2rem; }
.slidev-layout .three-grids figure { margin: 0; }
.slidev-layout .three-grids figcaption { margin-bottom: 0.3rem; color: var(--theme-gray-700); font-size: 1rem; font-weight: 700; }
.slidev-layout .three-grids p { margin: 0.2rem 0 0; font-size: 0.95rem; line-height: 1.4; }
.slidev-layout .three-grids p b { margin: 0 0.2rem; font-size: 1.5rem; }
.slidev-layout .three-grids p b.is-red { color: var(--theme-red); }
.slidev-layout .three-note { text-align: center; }
</style>

<!--
3 つのサブネットを全部数えました。

AZ a は、空きが 210 個で、空いている /28 は 0 個です。AZ c は空きが 54 個で、/28 は 0 個です。AZ d は空きが 214 個で、/28 は 2 個だけでした。

空きの数が多くても、/28 が取れるとは限りません。空きの数だけを見ていると、断片化には気づけません。
-->

---
title: 1 個ずつでも Pod は動く。ただし…
clicks: 1
---

<p class="lead">断片化していても Pod は動く。違いは <em>IP を取る速さ</em></p>

<svg class="fig speed-fig" viewBox="0 0 760 232" role="img" aria-label="IP の取り方の比較。prefix は 1 回で 16 個をまとめて取るので、Pod の作成が速い。secondary IP は 1 個ずつ取るので、Pod が増えると IP を取るのに時間がかかる">
  <defs>
    <marker id="speed-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <!-- prefix -->
  <text class="head is-red" x="0" y="22">prefix (/28)</text>
  <rect class="node" x="0" y="40" width="96" height="96" rx="10" />
  <text class="node-t" x="48" y="88">Node</text>
  <path class="flow is-thick" d="M100,88 H196" marker-end="url(#speed-arrow)" />
  <text class="flow-t" x="148" y="72">1 回</text>
  <rect class="pfx" x="204" y="46" width="146" height="84" rx="8" />
  <rect v-for="i in 16" :key="`p${i}`" class="ip" :x="214 + ((i - 1) % 8) * 16" :y="66 + Math.floor((i - 1) / 8) * 28" width="12" height="20" rx="2" />
  <text class="res" x="0" y="176">16 個をまとめて取る</text>
  <text class="res is-big" x="0" y="208">Pod の作成が速い</text>
  <!-- secondary IP -->
  <g v-click="1">
    <text class="head" x="410" y="22">secondary IP (/32)</text>
    <rect class="node" x="410" y="40" width="96" height="96" rx="10" />
    <text class="node-t" x="458" y="88">Node</text>
    <g v-for="i in 4" :key="`s${i}`">
      <path class="flow" :d="`M510,${32 + i * 24} H600`" marker-end="url(#speed-arrow)" />
      <rect class="ip" :x="608 + (i % 2) * 24" :y="22 + i * 24" width="12" height="20" rx="2" />
    </g>
    <text class="flow-t is-left" x="660" y="94">1 個ずつ</text>
    <text class="res" x="410" y="176">Pod ごとに API を呼ぶ</text>
    <text class="res is-big" x="410" y="208">Pod が増えると時間がかかる</text>
  </g>
</svg>

<div class="refs">

参考: [Create a Node Class for Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/create-node-class.html)

</div>

<style>
.speed-fig { margin-top: 0.8rem; }
.speed-fig .head { fill: var(--theme-gray-700); font-size: 20px; font-weight: 700; }
.speed-fig .head.is-red { fill: var(--theme-red); }
.speed-fig .node { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; }
.speed-fig .node-t { fill: var(--theme-navy); font-size: 18px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.speed-fig .flow { fill: none; stroke: var(--theme-gray-700); stroke-width: 1.5; }
.speed-fig .flow.is-thick { stroke: var(--theme-red); stroke-width: 5; }
.speed-fig .flow-t { fill: var(--theme-gray-700); font-size: 15px; font-weight: 700; text-anchor: middle; }
.speed-fig .flow-t.is-left { text-anchor: start; }
.speed-fig .pfx { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.speed-fig .ip { fill: var(--theme-red); }
.speed-fig .res { fill: var(--theme-gray-700); font-size: 16px; }
.speed-fig .res.is-big { fill: var(--theme-text); font-size: 21px; font-weight: 700; }
</style>

<!--
secondary IP に切り替わっても、Pod は動きます。断片化したサブネットでも、止まるわけではありません。

違いは IP を取る速さです。prefix は 1 回で 16 個をまとめて取ります。ドキュメントでは、Pod の作成が速い、とされています。

[click] secondary IP は 1 個ずつ取ります。NodeClass のドキュメントの secondary IP の説明には、Pod ごとに API の呼び出しが増え、Pod が増えると IP を取るのに時間がかかる、とあります。

Pod を速く作りたいときは、prefix で取れるほうが有利です。

未確認: ドキュメントの説明は NodeClass で secondary IP を選んだ場合のもの。断片化で切り替わった場合に同じだけ遅くなるかは、ドキュメントに無く、検証でも測っていない。
-->

---
title: Node に載る Pod の数も変わる
clicks: 2
---

<p class="lead">ENI の枠 1 つに入るのは、<em>prefix を 1 つ</em>か <em>secondary IP を 1 個</em></p>

<svg class="fig max-fig" viewBox="0 0 760 240" role="img" aria-label="c5a.large の Node。付けられる ENI は 3 個まで、ENI 1 個あたりの枠は 10 個。それぞれの ENI の 1 枠は ENI 自身の IP が使い、残りの 9 枠ずつ、合わせて 27 枠が Pod 用になる。1 枠に prefix を入れると 16 個、secondary IP を入れると 1 個の IP になる。max pods は secondary IP の場合で計算され、実測は 27 だった">
  <rect class="node" x="0" y="0" width="500" height="238" rx="12" />
  <text class="node-t" x="18" y="30">Node (c5a.large)</text>
  <g v-for="e in 3" :key="e" :transform="`translate(0 ${e * 62 - 14})`">
    <text class="eni-t" x="18" y="24">ENI {{ e }}</text>
    <g v-for="i in 10" :key="i">
      <rect class="ip" :class="i === 1 ? 'is-node' : $clicks === 1 ? 'is-pfx' : 'is-pod'" :x="84 + (i - 1) * 40" y="6" width="34" height="38" rx="5" />
      <text v-if="i > 1 && $clicks >= 1" class="ip-n" :class="{ 'is-pfx': $clicks === 1 }" :x="101 + (i - 1) * 40" y="25">{{ $clicks === 1 ? 16 : 1 }}</text>
    </g>
  </g>
  <text class="k" x="530" y="26">ENI 3 個 × 枠 10 個</text>
  <text class="k is-s" x="530" y="50">インスタンスタイプで決まる</text>
  <text v-click="1" class="k" x="530" y="96">prefix なら 1 枠に 16 個</text>
  <g v-click="2">
    <text class="k is-red" x="530" y="130">secondary IP なら 1 個</text>
    <text class="k is-s" x="530" y="154">max pods はこちらで計算する</text>
    <text class="n" x="530" y="220">27</text>
    <text class="k is-s" x="612" y="198">実測の max pods</text>
    <text class="k is-s" x="612" y="220">= 3 × (10 − 1)</text>
  </g>
</svg>

<ul class="ip-legend max-legend">
  <li><i class="is-node"></i>ENI 自身の IP が使う枠</li>
  <li><i class="is-spare"></i>Pod 用の枠 (数字は 1 枠で持てる IP の数)</li>
</ul>

<div class="refs">

参考: [Learn about VPC Networking and Load Balancing in EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html) / [Prefix mode for Linux](https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html) / [Specifications for Amazon EC2 compute optimized instances](https://docs.aws.amazon.com/ec2/latest/instancetypes/co.html)

</div>

<style>
.max-fig { margin-top: 0.4rem; }
.max-fig .node { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; }
.max-fig .node-t { fill: var(--theme-navy); font-size: 17px; font-weight: 700; }
.max-fig .eni-t { fill: var(--theme-gray-700); font-size: 15px; font-weight: 700; dominant-baseline: central; }
.max-fig .ip.is-node { fill: var(--theme-navy); }
.max-fig .ip.is-pod { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 4 3; }
.max-fig .ip.is-pfx { fill: var(--theme-red); stroke: var(--theme-red); stroke-width: 1.5; }
.max-fig .ip-n { fill: var(--theme-red); font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.max-fig .ip-n.is-pfx { fill: #fff; }
.max-fig .k { fill: var(--theme-gray-700); font-size: 17px; font-weight: 700; }
.max-fig .k.is-s { font-size: 14px; font-weight: 400; }
.max-fig .k.is-red { fill: var(--theme-red); }
.max-fig .n { fill: var(--theme-red); font-size: 60px; font-weight: 700; }
.slidev-layout .max-legend { margin-top: 0.5rem; }
</style>

<!--
断片化は Node に載る Pod の数にも関わります。

Node に付けられる ENI の数と、ENI 1 個あたりの枠の数は、インスタンスタイプで決まっています。c5a.large は ENI が 3 個まで、枠は ENI ごとに 10 個です。それぞれ 1 枠は ENI 自身の IP が使うので、Pod 用の枠は 9 個ずつ、合わせて 27 個です。

secondary IP と prefix は、この枠に何を入れるかの違いです。

[click] 枠に prefix を入れると、1 枠で 16 個の IP を持てます。

[click] 枠に secondary IP を入れると、1 枠で 1 個です。Auto Mode は max pods を、断片化の最悪の場合を前提に計算します。つまり、全部の枠が secondary IP になった場合の数です。検証のクラスターでは、c5a.large の max pods は 27 でした。

未確認: 27 が「3 × (10 − 1)」で求まるという内訳は、数が合うことからの推測。Auto Mode の計算式はドキュメントに書かれていない。
-->
