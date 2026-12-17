---
layout: section
title: '02'
toc: なぜ移行したのか
---

# なぜ移行したのか

---
title: 移行前の構成と課題
# Appendix の設定の制約 から戻ってくる
routeAlias: before-migration
# 次の「Auto Mode でどう解決したか」へ、右の 4 つの課題を動かしてつなぐ
transition: view-transition
---

全部の Pod を *Fargate* で動かしていた <small class="now">いまは dev で検証を終え、stg を移している途中</small>

<div class="before-row">

<svg class="before-fig" viewBox="0 0 450 384" role="img" aria-label="移行前はアプリと環境の組ごとに Fargate プロファイルがあり、監視はサイドカーで各 Pod に入れていた。クリックごとに、Pod ごとの VM、サイドカー、Data Plane 全体に番号が付き、右にスケールアウトが遅い、パフォーマンスが安定しない、設定の制約が多い、バージョンアップの手間、の 4 つの課題が並ぶ">
  <rect class="frame" x="4" y="4" width="442" height="372" rx="12" />
  <text class="frame-label" x="225" y="28">stg のクラスター (移行前)</text>
  <rect class="managed" x="16" y="40" width="80" height="322" rx="8" />
  <text class="managed-label" x="56" y="186">Control</text>
  <text class="managed-label" x="56" y="204">Plane</text>
  <text class="managed-sub" x="56" y="228">AWS が管理</text>
  <rect class="frame" x="104" y="40" width="334" height="322" rx="8" />
  <text class="dp-label" x="271" y="62">Data Plane (全部 Fargate)</text>
  <rect class="profile" x="112" y="78" width="100" height="122" rx="6" />
  <text class="profile-label" x="162" y="95">アプリ A × stg</text>
  <rect class="vm" x="118" y="101" width="88" height="93" rx="5" />
  <text class="vm-label" x="162" y="110">VM</text>
  <rect class="pod" x="126" y="118" width="72" height="34" rx="5" />
  <text class="pod-label" x="162" y="135">Pod</text>
  <rect class="sidecar" x="126" y="160" width="72" height="26" rx="4" />
  <text class="sidecar-label" x="162" y="173">監視</text>
  <rect class="profile" x="222" y="78" width="100" height="122" rx="6" />
  <text class="profile-label" x="272" y="95">アプリ A × dev</text>
  <rect class="vm" x="228" y="101" width="88" height="93" rx="5" />
  <text class="vm-label" x="272" y="110">VM</text>
  <rect class="pod" x="236" y="118" width="72" height="34" rx="5" />
  <text class="pod-label" x="272" y="135">Pod</text>
  <rect class="sidecar" x="236" y="160" width="72" height="26" rx="4" />
  <text class="sidecar-label" x="272" y="173">監視</text>
  <rect class="profile" x="332" y="78" width="100" height="122" rx="6" />
  <text class="profile-label" x="382" y="95">アプリ B × stg</text>
  <rect class="vm" x="338" y="101" width="88" height="93" rx="5" />
  <text class="vm-label" x="382" y="110">VM</text>
  <rect class="pod" x="346" y="118" width="72" height="34" rx="5" />
  <text class="pod-label" x="382" y="135">Pod</text>
  <rect class="sidecar" x="346" y="160" width="72" height="26" rx="4" />
  <text class="sidecar-label" x="382" y="173">監視</text>
  <rect class="profile" x="112" y="214" width="100" height="122" rx="6" />
  <text class="profile-label" x="162" y="231">アプリ B × dev</text>
  <rect class="vm" x="118" y="237" width="88" height="93" rx="5" />
  <text class="vm-label" x="162" y="246">VM</text>
  <rect class="pod" x="126" y="254" width="72" height="34" rx="5" />
  <text class="pod-label" x="162" y="271">Pod</text>
  <rect class="sidecar" x="126" y="296" width="72" height="26" rx="4" />
  <text class="sidecar-label" x="162" y="309">監視</text>
  <rect class="profile" x="222" y="214" width="100" height="122" rx="6" />
  <text class="profile-label" x="272" y="231">アプリ C × stg</text>
  <rect class="vm" x="228" y="237" width="88" height="93" rx="5" />
  <text class="vm-label" x="272" y="246">VM</text>
  <rect class="pod" x="236" y="254" width="72" height="34" rx="5" />
  <text class="pod-label" x="272" y="271">Pod</text>
  <rect class="sidecar" x="236" y="296" width="72" height="26" rx="4" />
  <text class="sidecar-label" x="272" y="309">監視</text>
  <rect class="profile" x="332" y="214" width="100" height="122" rx="6" />
  <text class="profile-label" x="382" y="231">アプリ C × dev</text>
  <rect class="vm" x="338" y="237" width="88" height="93" rx="5" />
  <text class="vm-label" x="382" y="246">VM</text>
  <rect class="pod" x="346" y="254" width="72" height="34" rx="5" />
  <text class="pod-label" x="382" y="271">Pod</text>
  <rect class="sidecar" x="346" y="296" width="72" height="26" rx="4" />
  <text class="sidecar-label" x="382" y="309">監視</text>
  <text class="legend" x="271" y="354">アプリ × 環境ごとに Fargate プロファイルが増えた</text>
  <!-- 課題ごとに、図の該当する所へ番号を付ける。中身は右の HTML のカードに出す -->
  <g v-click="1">
    <circle class="mark" cx="206" cy="194" r="11" />
    <text class="mark-num" x="206" y="194">1</text>
  </g>
  <g v-click="2">
    <circle class="mark" cx="316" cy="194" r="11" />
    <text class="mark-num" x="316" y="194">2</text>
  </g>
  <g v-click="3">
    <circle class="mark" cx="418" cy="160" r="11" />
    <text class="mark-num" x="418" y="160">3</text>
  </g>
  <g v-click="4">
    <circle class="mark" cx="438" cy="40" r="11" />
    <text class="mark-num" x="438" y="40">4</text>
  </g>
</svg>

<div class="issues">
  <div v-for="(c, i) in [
      { t: 'スケールアウトが遅い', b: 'Pod を増やすたびに<br>VM の用意から始まる' },
      { t: 'パフォーマンスが安定しない', b: 'インスタンスファミリーを選べず、<br>当たる CPU で性能が揺れる' },
      { t: '設定の制約が多い', b: 'プロファイル・ログ・監視が<br>Fargate 専用の作りになる' },
      { t: 'バージョンアップの手間', b: 'アドオンを上げたうえで、<br>全部の Pod を作り直す' },
    ]" :key="c.t" v-click="i + 1" class="issue" :style="{ viewTransitionName: `issue-${i + 1}` }">
    <span class="issue-num">{{ i + 1 }}</span>
    <div><b class="issue-t">{{ c.t }}</b><p class="issue-b" v-html="c.b" /></div>
  </div>
</div>

</div>

<small class="before-link"><span v-click="3">③ の中身: <Link to="fargate-config">設定の制約 (Fargate 用の作りのつらさ) →</Link></span><span v-click="4"> / ④ の中身: <Link to="version-up">バージョンアップの作業 →</Link></span></small>

<style>
.before-row { display: flex; justify-content: center; gap: 0.8rem; margin-top: 0.5rem; }
.before-fig { display: block; height: 20rem; flex: none; color: var(--theme-text); }
.before-fig .frame { fill: none; stroke: currentColor; stroke-width: 2; }
.before-fig .frame-label { fill: currentColor; font-size: 16px; font-weight: 700; text-anchor: middle; }
.before-fig rect.managed { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-dasharray: 6 4; }
.before-fig .managed-label { fill: var(--theme-muted); font-size: 14px; font-weight: 700; text-anchor: middle; }
.before-fig .managed-sub { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: middle; }
.before-fig .dp-label { fill: currentColor; font-size: 14px; font-weight: 700; text-anchor: middle; }
/* Fargate プロファイル (点線) の中に、Pod ごとの VM (グレーの実線) を描く */
.before-fig rect.profile { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 5 3; }
.before-fig rect.vm { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.before-fig .vm-label { fill: var(--theme-gray-700); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.before-fig .profile-label { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; }
.before-fig rect.pod { fill: var(--theme-red); }
.before-fig .pod-label { fill: #fff; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.before-fig rect.sidecar { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); }
.before-fig .sidecar-label { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.before-fig .legend { fill: var(--theme-muted); font-size: 12px; text-anchor: middle; }
/* 課題の番号。図の中の番号と右の説明の番号をそろえる */
.before-fig circle.mark { fill: var(--theme-red); stroke: #fff; stroke-width: 2; }
.before-fig .mark-num { fill: #fff; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
/* 右の課題のカード。次のスライドの左の列へ、同じ名前 (issue-N) の要素として動く */
.issues { display: flex; flex-direction: column; gap: 0.5rem; width: 16rem; }
.issue { display: flex; gap: 0.5rem; align-items: flex-start; box-sizing: border-box; height: 4.25rem; padding: 0.45rem 0.7rem; border: 1.5px solid var(--theme-gray-300); border-radius: 8px; background: #fff; }
.issue-num { flex: none; width: 1.15rem; height: 1.15rem; margin-top: 0.1rem; border-radius: 50%; background: var(--theme-red); color: #fff; font-size: 0.7rem; font-weight: 700; display: flex; align-items: center; justify-content: center; }
.issue-t { display: block; color: var(--theme-red); font-size: 0.8rem; line-height: 1.4; }
.slidev-layout .issue-b { margin: 0.1rem 0 0; font-size: 0.66rem; line-height: 1.45; }
.slidev-layout .now { margin-left: 0.8rem; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
.before-link { display: block; margin-top: 0.5rem; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

<!--
移行前は全部の Pod を Fargate で動かしていました。課題は 4 つありました。

[click] 1 つ目は、スケールアウトが遅いことです。Fargate は Pod を増やすたびに VM の用意から始まるので、Pod が Ready になるまで 1 分以上かかります。

[click] 2 つ目は、パフォーマンスが安定しないことです。インスタンスファミリーを選べないので、「この Pod はこの CPU の Node で動かしたい」という指定ができません。どの CPU に当たるかで、性能が揺れてしまいます。

[click] 3 つ目は、設定の制約が多いことです。アプリと環境の組ごとに、Fargate プロファイルが要ります。ログは、Fargate 専用の Fluent Bit の設定で送っています。監視は DaemonSet を置けないので、サイドカーとして Pod ごとにエージェントを入れています。

[click] 4 つ目は、バージョンアップの手間です。アドオンを上げたうえで、全部の Pod を作り直す必要がありました。
-->

---
title: Auto Mode でどう解決したか
routeAlias: how-solved
# 解決を 1 行ずつクリックで出し、最後に Auto Mode だから得られるものを札で示す
clicks: 5
---

<div class="how">
  <span class="how-h">移行前の課題 (Fargate)</span><span /><span class="how-h is-red">Auto Mode での解決と具体例</span>
  <template v-for="(r, i) in [
      { p: 'スケールアウトが遅い', pb: 'Pod を増やすたびに<br>VM の用意から始まる', s: 'Node に空きがあれば、VM を待たずに起動', e: 'Pod の起動 69 秒 → 空きあり 13 秒 / 空きなし 67 秒' },
      { p: 'パフォーマンスが安定しない', pb: 'インスタンスファミリーを選べず、<br>当たる CPU で性能が揺れる', s: 'NodePool でインスタンスの系列と世代を絞る', e: 'C・M・R 系の第 5 世代以上に絞った' },
      { p: '設定の制約が多い', pb: 'プロファイル・ログ・監視が<br>Fargate 専用の作りになる', s: 'Kubernetes の標準のやり方に戻れる', e: 'プロファイル不要。ログも監視も DaemonSet で入れる' },
      { p: 'バージョンアップの手間', pb: 'アドオンを上げたうえで、<br>全部の Pod を作り直す', s: 'Node と標準のアドオンは AWS が入れ替える', e: '自分で上げるのは Control Plane と自前のアドオン' },
    ]" :key="r.p">
    <!-- 前のスライドの右のカード (issue-N) がここへ動く -->
    <div class="issue" :style="{ viewTransitionName: `issue-${i + 1}` }">
      <span class="issue-num">{{ i + 1 }}</span>
      <div><b class="issue-t">{{ r.p }}</b><p class="issue-b" v-html="r.pb" /></div>
    </div>
    <span v-click="i + 1" class="how-arrow">→</span>
    <div v-click="i + 1" class="sol" :class="{ 'is-node': $clicks >= 5 && i < 3, 'is-key': $clicks >= 5 && i === 3 }">
      <div class="sol-main">
        <b class="sol-t">{{ r.s }}</b>
        <p class="sol-e"><span class="ex">例</span>{{ r.e }}</p>
      </div>
      <span v-if="$clicks >= 5" class="sol-tag">{{ i < 3 ? 'Node に戻せば得られる' : 'Auto Mode だから得られる' }}</span>
    </div>
  </template>
</div>


<small class="how-note">くわしく: <Link to="daemonset-vs-sidecar">監視の置き方 →</Link> / <Link to="version-up">バージョンアップ →</Link></small>

<style>
.how { display: grid; grid-template-columns: 16rem 1.8rem 1fr; gap: 0.5rem 0.4rem; align-items: center; margin-top: 0.5rem; }
.how-h { color: var(--theme-gray-700); font-size: 0.7rem; font-weight: 700; }
.how-h.is-red { color: var(--theme-red); }
/* 前のスライドの課題のカードと同じ見た目にして、位置だけが動くようにする */
.issue { display: flex; gap: 0.5rem; align-items: flex-start; box-sizing: border-box; height: 4.25rem; padding: 0.45rem 0.7rem; border: 1.5px solid var(--theme-gray-300); border-radius: 8px; background: #fff; }
.issue-num { flex: none; width: 1.15rem; height: 1.15rem; margin-top: 0.1rem; border-radius: 50%; background: var(--theme-red); color: #fff; font-size: 0.7rem; font-weight: 700; display: flex; align-items: center; justify-content: center; }
.issue-t { display: block; color: var(--theme-red); font-size: 0.8rem; line-height: 1.4; }
.slidev-layout .issue-b { margin: 0.1rem 0 0; font-size: 0.66rem; line-height: 1.45; }
.how-arrow { color: var(--theme-red); font-size: 1.3rem; font-weight: 700; text-align: center; }
.sol { box-sizing: border-box; height: 4.25rem; padding: 0.55rem 0.9rem; border: 1.5px solid var(--theme-red); border-radius: 8px; background: var(--theme-red-50); display: flex; align-items: center; gap: 0.75rem; }
.sol-main { flex: 1; min-width: 0; }
/* 最後のクリックで、Node に戻せば得られる 3 つを薄くし、Auto Mode だから得られる 1 つを濃くする */
.sol.is-node { border-color: var(--theme-gray-300); background: #fff; }
.sol.is-node .sol-t { color: var(--theme-navy); }
.sol.is-key { border-width: 3px; }
.sol-tag { flex: none; padding: 0.15rem 0.6rem; border-radius: 999px; border: 1px solid var(--theme-gray-500); color: var(--theme-gray-700); font-size: 0.62rem; font-weight: 700; white-space: nowrap; animation: how-in 0.4s var(--theme-ease-out, ease-out) both; }
.sol.is-key .sol-tag { border-color: var(--theme-red); background: var(--theme-red); color: #fff; font-size: 0.72rem; }
.sol-t { color: var(--theme-red); font-size: 0.85rem; line-height: 1.4; }
.slidev-layout .sol-e { margin: 0.2rem 0 0; font-size: 0.72rem; line-height: 1.4; }
.sol-e .ex { margin-right: 0.6rem; color: var(--theme-gray-700); font-weight: 700; }
.how-arrow.slidev-vclick-target:not(.slidev-vclick-hidden),
.sol.slidev-vclick-target:not(.slidev-vclick-hidden) { animation: how-in 0.4s var(--theme-ease-out, ease-out) both; }
@keyframes how-in { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
.how-note { display: block; margin-top: 0.25rem; text-align: right; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

<!--
この 4 つの課題が、Auto Mode でどうなったかを見ます。

[click] 1 つ目のスケールアウトです。Node に空きがあれば、VM を待たずに Pod が起動します。Pod の起動は 69 秒から、空きがあるときは 13 秒になりました。空きがないときは 67 秒で、Fargate とほぼ同じです。

[click] 2 つ目のパフォーマンスです。NodePool で、インスタンスの系列と世代を絞れます。

[click] 3 つ目の設定の制約です。Kubernetes の標準のやり方に戻れます。プロファイルは要らなくなり、ログも監視も DaemonSet で入れられます。

[click] 4 つ目のバージョンアップです。Node と標準のアドオンは、AWS が入れ替えてくれます。自分で上げるのは、Control Plane と自分で入れたアドオンだけです。

[click] この 4 つのうち、1 つ目から 3 つ目は、Node に戻せば得られるものです。Karpenter を自分で入れても得られます。4 つ目は Auto Mode だから得られます。Node と Karpenter の運用を AWS に任せたまま、Node の良さも手に入るのが、Auto Mode を選んだ理由です。
-->

---
title: セキュリティの要件
# Appendix の NetworkPolicy から戻ってくる
routeAlias: pod-isolation
# 1 クリック目で Fargate では使えないことを、2 クリック目で隔離のポリシー (#1050 で決めたもの) を見せる
clicks: 2
---

顧客のセキュリティチェックで、*不正アクセスされた Pod を隔離できること*を求められた

<div class="iso-row">
<svg class="isolate-fig" :class="{ 'is-fg': $clicks === 1, 'is-am': $clicks >= 2 }" viewBox="0 0 520 330" role="img" aria-label="AWS が勧める手順: 怪しい Pod を消さずに NetworkPolicy で通信を全部止め、代わりの Pod を新しく作る。クリックすると、Fargate では NetworkPolicy を使えず壁がグレーになり、次のクリックで Auto Mode なら使えることが付いて壁が戻り、右に隔離のポリシーが出る。quarantine のラベルが付いた Pod の通信を、入りも出もすべて止める ClusterNetworkPolicy で、事故のときは Pod にこのラベルを付けるだけ。NetworkPolicy は前もって ConfigMap で有効にしておく">
  <defs>
    <marker id="iso-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="frame" x="6" y="6" width="508" height="318" rx="12" />
  <text class="frame-label" x="22" y="32">Data Plane</text>
  <text class="steps-label" x="498" y="32">AWS が勧める手順</text>
  <rect class="wall" x="36" y="88" width="196" height="138" rx="10" />
  <text class="wall-label" x="134" y="78">NetworkPolicy で通信を全部止める</text>
  <rect class="pod is-bad" x="74" y="114" width="120" height="64" rx="8" />
  <text class="pod-label" x="134" y="146">怪しい Pod</text>
  <!-- 壁が当たるかどうか。Fargate では当てられず、Auto Mode なら使える -->
  <g class="st-fg">
    <rect class="badge-fg" x="52" y="190" width="164" height="24" rx="12" />
    <text class="badge-t" x="134" y="202">Fargate: 使えない</text>
  </g>
  <g class="st-am">
    <rect class="badge-am" x="52" y="190" width="164" height="24" rx="12" />
    <text class="badge-t" x="134" y="202">Auto Mode: 使える</text>
  </g>
  <text class="note" x="134" y="254">消さずに残して調べる</text>
  <rect class="pod" x="340" y="70" width="140" height="60" rx="8" />
  <text class="pod-label" x="410" y="100">ほかの Pod</text>
  <rect class="pod is-new" x="340" y="200" width="140" height="60" rx="8" />
  <text class="pod-label is-dark" x="410" y="230">代わりの Pod</text>
  <path class="line" d="M338,100 L236,140" marker-end="url(#iso-arrow)" />
  <text class="cross" x="286" y="121">✕</text>
  <path class="line" d="M236,170 L338,210" />
  <text class="cross" x="286" y="192">✕</text>
  <text class="note" x="410" y="290">新しく作って入れ替える</text>

</svg>

<div v-click="2" class="iso-code">
<p class="iso-h">隔離用のポリシー <small>前もってクラスターに apply しておくマニフェスト</small></p>

```yaml
apiVersion: networking.k8s.aws/v1alpha1
kind: ClusterNetworkPolicy
metadata:
  name: quarantine
spec:
  tier: Admin
  priority: 0
  subject:
    pods:
      namespaceSelector: {}
      podSelector:
        matchLabels: {quarantine: "true"}
  ingress:
  - name: deny-all-ingress
    action: Deny
    from:
    - namespaces: {}
  egress:
  - name: deny-all-egress
    action: Deny
    to:
    - namespaces: {}
    - networks: ["0.0.0.0/0"]
```

<p class="iso-code-cap">事故のときは、Pod に <code>quarantine=true</code> を付けるだけ</p>
</div>
</div>

<small class="np-link">Auto Mode の Node は SG の付け替えも termination protection もできないので、隔離は NetworkPolicy で行う (<Link to="incident-investigation">事故のときの調べ方 →</Link>)<br><Link to="np-fargate">NetworkPolicy</Link> は、前もって ConfigMap で有効にしておく</small>

<div class="refs">

参考: [Incident response and forensics](https://docs.aws.amazon.com/eks/latest/best-practices/incident-response-and-forensics.html) / [Limit Pod traffic with Kubernetes network policies](https://docs.aws.amazon.com/eks/latest/userguide/cni-network-policy.html) / [Use Network Policies with EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-net-pol.html)

</div>

<style>
.iso-row { display: flex; align-items: center; gap: 1.25rem; margin-top: 0.5rem; }
.isolate-fig { display: block; flex: 0 0 56%; max-height: 19rem; color: var(--theme-text); }
.iso-code { flex: 1; min-width: 0; }
/* 24 行のコードを図の高さに収める */
.iso-code { --slidev-code-font-size: 0.55rem; --slidev-code-line-height: 1.2; }
.slidev-layout .iso-h { margin: 0 0 0.2rem; color: var(--theme-red); font-size: 0.8rem; font-weight: 700; }
.iso-h small { margin-left: 0.5em; color: var(--theme-muted); font-size: var(--theme-font-size-caption); font-weight: 400; }
.iso-code .slidev-code-wrapper { margin-top: 0 !important; }
.slidev-layout .iso-code-cap { margin: 0.4rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
.isolate-fig .frame { fill: none; stroke: currentColor; stroke-width: 2; }
.isolate-fig .frame-label { fill: currentColor; font-size: 15px; font-weight: 700; }
.isolate-fig .steps-label { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: end; }
/* 通信を止める壁。赤の太い点線で囲む。Fargate では当てられないのでグレーにする */
.isolate-fig rect.wall {
  fill: var(--theme-red-50);
  stroke: var(--theme-red);
  stroke-width: 3;
  stroke-dasharray: 8 5;
  transition: fill 0.4s var(--theme-ease-out, ease-out), stroke 0.4s var(--theme-ease-out, ease-out);
}
.isolate-fig .wall-label { fill: var(--theme-red); font-size: 14px; font-weight: 700; text-anchor: middle; transition: fill 0.4s var(--theme-ease-out, ease-out); }
.isolate-fig.is-fg rect.wall { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); }
.isolate-fig.is-fg .wall-label { fill: var(--theme-gray-500); }
.isolate-fig rect.pod { fill: var(--theme-red); }
.isolate-fig rect.pod.is-bad { fill: var(--theme-gray-700); }
.isolate-fig rect.pod.is-new { fill: #fff; stroke: var(--theme-red); stroke-width: 2.5; stroke-dasharray: 6 4; }
.isolate-fig .pod-label { fill: #fff; font-size: 16px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.isolate-fig .pod-label.is-dark { fill: var(--theme-red); }
.isolate-fig .line { fill: none; stroke: var(--theme-gray-500); stroke-width: 2; stroke-dasharray: 6 4; }
.isolate-fig .cross { fill: var(--theme-red); font-size: 22px; font-weight: 700; text-anchor: middle; dominant-baseline: central; transition: opacity 0.4s var(--theme-ease-out, ease-out); }
.isolate-fig.is-fg .cross { opacity: 0.25; }
.isolate-fig .note { fill: var(--theme-muted); font-size: 14px; text-anchor: middle; }
.isolate-fig .st-fg,
.isolate-fig .st-am { opacity: 0; transition: opacity 0.4s var(--theme-ease-out, ease-out); }
.isolate-fig.is-fg .st-fg,
.isolate-fig.is-am .st-am { opacity: 1; }
.isolate-fig rect.badge-fg { fill: var(--theme-gray-700); }
.isolate-fig rect.badge-am { fill: var(--theme-red); }
.isolate-fig .badge-t { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }

@media (prefers-reduced-motion: reduce) {
  .isolate-fig rect.wall,
  .isolate-fig .wall-label,
  .isolate-fig .cross,
  .isolate-fig .st-fg,
  .isolate-fig .st-am { transition: none; }
}

.np-link { display: block; margin-top: -0.25rem; font-size: var(--theme-font-size-caption); line-height: 1.5; }
</style>

<!--
移行の理由は、もう 1 つあります。セキュリティの要件です。

顧客のセキュリティチェックで、不正アクセスされた Pod を隔離できることを求められました。AWS が勧める手順は、怪しい Pod を消さずに NetworkPolicy で通信を全部止め、代わりの Pod を新しく作る、というものです。

[click] ところが、Fargate では NetworkPolicy を使えません。

[click] Auto Mode なら使えます。右が隔離用のポリシーです。前もってクラスターに置いておき、事故のときは Pod に quarantine=true のラベルを付けるだけで、その Pod の通信を全部止められます。

Auto Mode の Node は、セキュリティグループの付け替えも termination protection もできません。dev で試して、どちらも拒否されました。そのため、隔離は NetworkPolicy で行います。
-->

---
layout: section
title: '03'
toc: 移行にあたり決めたこと
---

# 移行にあたり決めたこと

---
title: 移行で新たに考えること
# NodePool とは (Appendix) から戻ってくる
routeAlias: migration-todo
---

*Node が見える構成*になり、新しく決めることが出てくる

<svg class="todo-fig" viewBox="0 0 760 326" role="img" aria-label="Auto Mode のクラスターの図に、新しく決めることを問いの形で番号で置いている。1 入れ替わり (Fargate より頻繁に Node が入れ替わる。止まらないようにするには)、2 事故の調査 (Fargate では取れなかった Node の証拠をどう取るか)、3 requests / limits (Node に Pod を詰める。今の値のままで足りるか)、4 Pod の置き場所 (NodePool をどう分けるか)、5 IP の消費 (Fargate より前もって確保する IP が多い。サブネットの IP は足りるか)、6 Pod の分離 (同じ Node の Pod をどう分けるか)、7 Pod の認証 (Auto Mode で使える Pod Identity を利用するか)、8 ログ・監視 (Fargate 用の作りをどう移すか)、9 ALB (LB Controller は自前か組み込みか)。">
  <defs>
    <marker id="todo-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" class="arrow-head" />
    </marker>
  </defs>
  <!-- AWS 側 (点線): Control Plane・IAM・ALB。IAM は番号が上から並ぶよう右下に置く -->
  <rect class="aws" x="150" y="6" width="370" height="62" rx="8" />
  <text class="box-t" x="166" y="24">Control Plane</text>
  <rect class="np" x="166" y="38" width="96" height="24" rx="6" />
  <text class="np-t" x="214" y="50">NodePool</text>
  <rect class="aws" x="630" y="282" width="124" height="34" rx="8" />
  <text class="aws-t" x="692" y="299">IAM</text>
  <rect class="aws" x="8" y="134" width="100" height="34" rx="8" />
  <text class="aws-t" x="58" y="151">ALB</text>
  <line class="flow" x1="108" y1="149" x2="176" y2="149" marker-end="url(#todo-arrow)" />
  <!-- VPC と Node -->
  <rect class="vpc" x="150" y="76" width="460" height="216" rx="10" />
  <text class="box-t" x="166" y="92">VPC</text>
  <rect class="node" x="166" y="106" width="210" height="156" rx="6" />
  <text class="box-t" x="178" y="122">Node (EC2)</text>
  <rect class="pod" x="178" y="134" width="78" height="30" rx="4" />
  <text class="pod-t" x="217" y="149">Pod</text>
  <rect class="pod" x="286" y="134" width="78" height="30" rx="4" />
  <text class="pod-t" x="325" y="149">Pod</text>
  <rect class="ds" x="178" y="232" width="186" height="22" rx="4" />
  <text class="ds-t" x="271" y="243">DaemonSet</text>
  <rect class="node" x="390" y="106" width="204" height="156" rx="6" />
  <text class="box-t" x="402" y="122">Node (EC2)</text>
  <rect class="pod" x="402" y="134" width="78" height="30" rx="4" />
  <text class="pod-t" x="441" y="149">Pod</text>
  <rect class="pod" x="500" y="134" width="78" height="30" rx="4" />
  <text class="pod-t" x="539" y="149">Pod</text>
  <rect class="ds" x="402" y="232" width="180" height="22" rx="4" />
  <text class="ds-t" x="492" y="243">DaemonSet</text>
  <!-- 1〜2: Node のまわり -->
  <g v-click>
    <g>
      <line class="lead" x1="596" y1="118" x2="631" y2="118" />
      <circle class="mk" cx="640" cy="118" r="9" />
      <text class="mk-n" x="640" y="118">1</text>
      <text class="mk-l" x="654" y="118">入れ替わり</text>
      <text class="mk-d" x="631" y="136">Fargate より頻繁に入れ替わる</text>
      <text class="mk-d" x="631" y="150">止まらないようにするには?</text>
    </g>
    <g>
      <line class="lead" x1="596" y1="172" x2="631" y2="172" />
      <circle class="mk" cx="640" cy="172" r="9" />
      <text class="mk-n" x="640" y="172">2</text>
      <text class="mk-l" x="654" y="172">事故の調査</text>
      <text class="mk-d" x="631" y="190">Fargate では取れなかった</text>
      <text class="mk-d" x="631" y="204">Node の証拠をどう取る?</text>
    </g>
  </g>
  <!-- 3〜6: 置き場所と通信。1 つずつ出す -->
  <g v-click>
    <g>
      <circle class="mk" cx="17" cy="244" r="9" />
      <text class="mk-n" x="17" y="244">3</text>
      <text class="mk-l" x="31" y="244">requests / limits</text>
      <text class="mk-d" x="8" y="262">Node に Pod を詰める</text>
      <text class="mk-d" x="8" y="276">今の値のままで足りる?</text>
    </g>
  </g>
  <g v-click>
    <g>
      <circle class="mk" cx="280" cy="24" r="9" />
      <text class="mk-n" x="280" y="24">4</text>
      <text class="mk-l" x="294" y="24">Pod の置き場所</text>
      <text class="mk-d" x="271" y="42">NodePool をどう分ける?</text>
    </g>
  </g>
  <g v-click>
    <g>
      <circle class="mk" cx="214" cy="92" r="9" />
      <text class="mk-n" x="214" y="92">5</text>
      <text class="mk-l" x="228" y="92">IP の消費</text>
      <text class="mk-d" x="292" y="92">Fargate より前もって確保する IP が多い。足りる?</text>
    </g>
  </g>
  <g v-click>
    <g>
      <line class="wall" x1="271" y1="130" x2="271" y2="168" />
      <circle class="mk" cx="186" cy="186" r="9" />
      <text class="mk-n" x="186" y="186">6</text>
      <text class="mk-l" x="200" y="186">Pod の分離</text>
      <text class="mk-d" x="177" y="204">同じ Node の Pod を</text>
      <text class="mk-d" x="177" y="218">どう分ける?</text>
    </g>
  </g>
  <!-- 7〜9: Pod のまわり。1 つずつ出す -->
  <g v-click>
    <g>
      <path class="flow" d="M578,149 H587 V299 H628" marker-end="url(#todo-arrow)" />
      <circle class="mk" cx="640" cy="236" r="9" />
      <text class="mk-n" x="640" y="236">7</text>
      <text class="mk-l" x="654" y="236">Pod の認証</text>
      <text class="mk-d" x="631" y="254">Auto Mode で使える</text>
      <text class="mk-d" x="631" y="268">Pod Identity を利用するか?</text>
    </g>
  </g>
  <g v-click>
    <g>
      <circle class="mk" cx="410" cy="196" r="9" />
      <text class="mk-n" x="410" y="196">8</text>
      <text class="mk-l" x="424" y="196">ログ・監視</text>
      <text class="mk-d" x="401" y="214">Fargate 用の作りをどう移す?</text>
    </g>
  </g>
  <g v-click>
    <g>
      <circle class="mk" cx="17" cy="112" r="9" />
      <text class="mk-n" x="17" y="112">9</text>
      <text class="mk-l" x="31" y="112">ALB</text>
      <text class="mk-d" x="8" y="186">LB Controller は</text>
      <text class="mk-d" x="8" y="200">自前か組み込みか?</text>
    </g>
  </g>
</svg>


<p class="todo-cap">2 で取れるもの: <Link to="node-logs">Fargate との違い</Link> / 4 の分け方: <Link to="nodepool">NodePool</Link> / 6 の Pod の守り方: <Link to="pod-security">Pod Security Admission</Link> / 7 の比べ方: <Link to="pod-auth">IRSA と Pod Identity</Link></p>

<style>
.todo-fig { display: block; width: 100%; max-height: 20rem; margin-top: 0.25rem; color: var(--theme-text); }
/* 点線の箱は AWS 側 */
.todo-fig rect.aws { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 5 3; }
.todo-fig rect.vpc { fill: var(--theme-gray-50); stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1.5; }
.todo-fig rect.node { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.todo-fig rect.pod { fill: var(--theme-red); }
.todo-fig rect.ds { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); }
.todo-fig rect.np { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.todo-fig rect.sg { fill: none; stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 6 4; }
.todo-fig .box-t { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.todo-fig .aws-t { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.todo-fig .np-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.todo-fig .pod-t { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.todo-fig .ds-t { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.todo-fig .flow { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.todo-fig .arrow-head { fill: var(--theme-gray-500); }
.todo-fig .lead { stroke: var(--theme-red); stroke-width: 1.2; stroke-dasharray: 3 2; }
.todo-fig .wall { stroke: var(--theme-red); stroke-width: 3; }
.todo-fig circle.mk { fill: var(--theme-red); }
.todo-fig .mk-n { fill: #fff; font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.todo-fig .mk-l { fill: var(--theme-red); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.todo-fig .mk-d { fill: var(--theme-gray-700); font-size: 10px; dominant-baseline: central; }

.todo-cap { margin: 0.25rem 0 0; font-size: 0.7rem; color: var(--theme-muted); }
</style>

<!--
ここからは、移行にあたり決めたことです。

Fargate では Node が見えませんでした。Auto Mode では Node が見える構成になるので、新しく決めることが出てきます。全部で 9 つあります。

[click] 1 つ目は入れ替わりです。Fargate より頻繁に Node が入れ替わるので、止まらないようにする必要があります。2 つ目は事故の調査です。Fargate では取れなかった Node の証拠を、どう取るかです。

[click] 3 つ目は requests と limits です。Node に Pod を詰めるので、今の値のままで足りるかを見直します。

[click] 4 つ目は Pod の置き場所です。NodePool をどう分けるかです。

[click] 5 つ目は IP の消費です。Fargate より前もって確保する IP が多いので、足りるかを確かめます。

[click] 6 つ目は Pod の分離です。同じ Node に載る Pod を、どう分けるかです。

[click] 7 つ目は Pod の認証です。Auto Mode で使える Pod Identity を使うかどうかです。

[click] 8 つ目はログと監視です。Fargate 用の作りを、どう移すかです。

[click] 9 つ目は ALB です。LB Controller を自前のまま使うか、組み込みに移すかです。
-->

---
title: それぞれどう決めたか
routeAlias: todo-decisions
# 前のスライドの番号の順に、決めたことを並べる。まとめなので、最初から全部出す
---


<div class="dec">
  <template v-for="g in [
      { h: 'Node のまわり', rows: [
        { n: 1, t: '入れ替わり', d: 'レプリカ 2 つ以上は PDB で 1 つずつ。1 つしか動かせない定期実行の Pod は do-not-disrupt', to: 'node-replace', l: '次で話す' },
        { n: 2, t: '事故の調査', d: 'Node の証拠を NodeDiagnostic などで取る。調査用のイメージと S3 を先に用意する', to: 'incident-investigation', l: '調べ方' },
      ] },
      { h: '置き場所と通信', rows: [
        { n: 3, t: 'requests / limits', d: '実測で決め直す。メモリは requests = limits、CPU は limits を外す', to: 'requests-limits', l: '決め方' },
        { n: 4, t: 'Pod の置き場所', d: 'NodePool は汎用と重いバッチの 2 つ。dev と stg の汎用は Spot も使う', to: 'nodepool', l: 'NodePool' },
        { n: 5, t: 'IP の消費', d: '今のサブネットに収まる', to: 'ip-usage', l: 'IP の取り方' },
        { n: 6, t: 'Pod の分離', d: '同じ Node の Pod はカーネルを共有する。PSA でアプリの Pod を restricted に絞る', to: 'pod-security', l: 'PSA' },
      ] },
      { h: 'Pod のまわり', rows: [
        { n: 7, t: 'Pod の認証', d: 'IRSA のまま。Pod Identity は見送る', to: 'pod-auth', l: '比べ方' },
        { n: 8, t: 'ログ・監視', d: 'Fluent Bit の DaemonSet で今と同じロググループへ送る。New Relic にもそのまま届く', to: 'log-path', l: '設定' },
        { n: 9, t: 'ALB', d: '組み込みの ALB に移す。新しい ALB を作り、DNS で切り替える', to: 'alb-switch', l: '切り替え方' },
      ] },
    ]" :key="g.h">
    <div class="dec-g">
      <p class="dec-h">{{ g.h }}</p>
      <div v-for="r in g.rows" :key="r.n" class="dec-r">
        <span class="dec-n">{{ r.n }}</span>
        <b class="dec-t">{{ r.t }}</b>
        <span class="dec-d" :class="{ 'is-todo': r.todo }">{{ r.d }}</span>
        <Link v-if="r.to" :to="r.to" class="dec-l">{{ r.l }} →</Link>
      </div>
    </div>
  </template>
</div>

<style>
.dec { display: grid; gap: 0.35rem; margin-top: 0.5rem; }
.dec-g { display: grid; gap: 0.15rem; }
.slidev-layout .dec-h { margin: 0; color: var(--theme-muted); font-size: 0.65rem; font-weight: 700; }
.dec-r { display: grid; grid-template-columns: 1.4rem 7.5rem 1fr auto; align-items: center; gap: 0.6rem; font-size: 0.8rem; line-height: 1.35; }
.dec-n { display: inline-grid; place-items: center; width: 1.25rem; height: 1.25rem; border-radius: 999px; background: var(--theme-red); color: #fff; font-size: 0.65rem; font-weight: 700; }
.dec-t { color: var(--theme-red); }
.dec-d.is-todo { color: var(--theme-muted); font-style: italic; }
.dec-l { font-size: 0.65rem; white-space: nowrap; }
</style>

<!--
9 つをどう決めたかの一覧です。ここでは全部は読みません。このあと、1 つずつ話します。

大きく 3 つに分かれます。Node のまわり、置き場所と通信、Pod のまわりです。
-->

---
title: "1. 入れ替わり: 課題"
# Appendix の drain とは から戻ってくる
routeAlias: node-replace
---

Fargate では OS のパッチのときだけだった<br>Auto Mode は Node を<em>最長 21 日で<Link to="drain">入れ替える</Link></em>ので<em>止まらない対策が要る</em>

<svg class="evict-fig" viewBox="0 0 760 312" role="img" aria-label="デプロイは新しい Pod を作ってから古い Pod を消す。Node の入れ替えは古い Pod を消してから新しい Pod を作るので、レプリカが 1 つだと動く Pod が 0 個の時間ができる。レプリカ 2 と PDB があれば 1 つずつ入れ替わり、常に 1 つは動いている">
  <text class="row-label" x="0" y="52">デプロイ</text>
  <text class="row-sub" x="0" y="72">作ってから消す</text>
  <rect class="bar is-old" x="200" y="26" width="300" height="22" rx="4" />
  <rect class="bar is-start" x="380" y="54" width="80" height="22" rx="4" />
  <rect class="bar is-new" x="460" y="54" width="290" height="22" rx="4" />

  <rect class="gap" x="350" y="112" width="100" height="44" rx="4" />
  <text class="row-label" x="0" y="134">Node の入れ替え</text>
  <text class="row-sub" x="0" y="154">レプリカ 1</text>
  <rect class="bar is-old" x="200" y="123" width="150" height="22" rx="4" />
  <rect class="bar is-start" x="350" y="123" width="100" height="22" rx="4" />
  <rect class="bar is-new" x="450" y="123" width="300" height="22" rx="4" />
  <text class="gap-label" x="400" y="176">動く Pod が 0 個</text>

  <g v-click class="evict-in">
    <text class="row-label" x="0" y="222">Node の入れ替え</text>
    <text class="row-sub" x="0" y="242">レプリカ 2 + PDB</text>
    <rect class="bar is-old" x="200" y="200" width="150" height="22" rx="4" />
    <rect class="bar is-start" x="350" y="200" width="100" height="22" rx="4" />
    <rect class="bar is-new" x="450" y="200" width="300" height="22" rx="4" />
    <rect class="bar is-old" x="200" y="228" width="280" height="22" rx="4" />
    <rect class="bar is-start" x="480" y="228" width="100" height="22" rx="4" />
    <rect class="bar is-new" x="580" y="228" width="170" height="22" rx="4" />
  </g>

  <line class="axis" x1="200" y1="276" x2="750" y2="276" />
  <text class="axis-label" x="750" y="300">時間 →</text>

  <!-- 凡例は時間の軸の下に横に並べ、縦の場所を取らない -->
  <rect class="bar is-old" x="200" y="291" width="74" height="18" rx="9" />
  <text class="lg-t" x="237" y="300">古い Pod</text>
  <rect class="bar is-start" x="284" y="291" width="64" height="18" rx="9" />
  <text class="lg-t is-start" x="316" y="300">起動中</text>
  <rect class="bar is-new" x="358" y="291" width="84" height="18" rx="9" />
  <text class="lg-t" x="400" y="300">新しい Pod</text>
</svg>

<div class="refs">

参考: [API-initiated Eviction](https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/) / [Karpenter: Disruption](https://karpenter.sh/docs/concepts/disruption/) / [Create a Node Pool for EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html) / [Set actions for AWS Fargate OS patching events](https://docs.aws.amazon.com/eks/latest/userguide/fargate-pod-patching.html)

</div>

<style>
.evict-fig { display: block; width: 80%; margin: 0.6rem auto 0; color: var(--theme-text); }
.evict-fig .row-label { fill: currentColor; font-size: 15px; font-weight: 700; }
.evict-fig .row-sub { fill: var(--theme-muted); font-size: 13px; }
.evict-fig .bar.is-old { fill: var(--theme-gray-700); }
.evict-fig .bar.is-new { fill: var(--theme-red); }
.evict-fig .evict-in.slidev-vclick-target:not(.slidev-vclick-hidden) { animation: evict-in 0.4s ease-out both; }
@keyframes evict-in { from { opacity: 0; } to { opacity: 1; } }
/* 起動中はまだリクエストを受けられないので、点線の枠だけにする */
.evict-fig .bar.is-start { fill: #fff; stroke: var(--theme-red); stroke-width: 2; stroke-dasharray: 5 3; }
.evict-fig .gap { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; stroke-dasharray: 6 4; }
.evict-fig .gap-label { fill: var(--theme-red); font-size: 14px; font-weight: 700; text-anchor: middle; }
.evict-fig .axis { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.evict-fig .axis-label { fill: var(--theme-muted); font-size: 13px; text-anchor: end; }
.evict-fig .lg-t { fill: #fff; font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.evict-fig .lg-t.is-start { fill: var(--theme-red); }
</style>

<!--
1 つ目は入れ替わりです。

Fargate で Pod が作り直されるのは、OS のパッチのときだけでした。Auto Mode は、Node を最長 21 日で入れ替えます。そのたびに、上に載っている Pod も作り直されます。

図の上の段はデプロイです。デプロイは、新しい Pod を作ってから古い Pod を消すので、止まりません。

真ん中の段は Node の入れ替えです。こちらは順番が逆で、古い Pod を消してから新しい Pod を作ります。レプリカが 1 つだと、動いている Pod が 0 個の時間ができます。

[click] レプリカを 2 つにして PDB を付けると、1 つずつ入れ替わります。常に 1 つは動いているので、止まりません。
-->

---
title: "1. 入れ替わり: 対応したこと"
# Appendix の PDB とは・do-not-disrupt の効き方 から戻ってくる
routeAlias: evict-config
---

Pod を 2 つ以上動かせるものには <em>PDB</em><small class="abbr">(PodDisruptionBudget)</small>、1 つしか動かせないものには <em>do-not-disrupt</em> を付けた

<div class="ctv-row">
<div v-click>
<p class="ctv-h">レプリカ 2 つ以上 → <Link to="pdb">PDB</Link> を足して 1 つずつ追い出す</p>
<p class="ctv-s">Web API・非同期ジョブ</p>

```yaml {7,10}
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api-stg
spec:
  # 同時に追い出してよい Pod の数
  maxUnavailable: 1
  # Ready でない Pod が枠を使い切って
  # 入れ替えが止まらないようにする
  unhealthyPodEvictionPolicy: AlwaysAllow
  selector:
    matchLabels:
      component: api
      environment: stg
```

</div>
<div>
<div v-click>
<p class="ctv-h">1 つしか動かせない → <Link to="do-not-disrupt">do-not-disrupt</Link> で先送りする</p>
<p class="ctv-s">定期実行 (cron)。レプリカを増やせず、<Link to="pdb">PDB では守れない</Link></p>

```yaml {6}
metadata:
  annotations:
    eks.amazonaws.com/compute-type: ec2
    # consolidation と drift では
    # この Pod の Node を入れ替えさせない
    karpenter.sh/do-not-disrupt: "true"
```

</div>
<div v-click class="ctv-asis"><b>レプリカ 1 つで、遅れてよい → そのまま</b><span>一部の非同期ジョブ (キューに残る)</span></div>

</div>
</div>

<p class="ctv-cap">移行のあいだは Fargate の環境と chart を共有するので、<code>computeType: ec2</code> にした環境だけに出す</p>

<style>
/* 略語の元の名前を、略語のすぐあとに小さく添える */
.slidev-layout .abbr { margin-left: 0.2em; color: var(--theme-muted); font-size: var(--theme-font-size-caption); font-weight: 400; }
.ctv-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; margin-top: 0.75rem; --slidev-code-font-size: 0.75rem; --slidev-code-line-height: 1.5; }
.slidev-layout .ctv-h { margin: 0; color: var(--theme-red); font-size: 0.85rem; font-weight: 700; }
.slidev-layout .ctv-s { margin: 0 0 0.3rem; color: var(--theme-muted); font-size: var(--theme-font-size-caption); line-height: 1.5; }
/* 設定を入れなかった分け方は、コードの代わりに枠で並べる */
.ctv-asis { display: flex; flex-direction: column; margin-top: 0.9rem; padding: 0.5rem 0.8rem; border: 1.5px dashed var(--theme-gray-500); border-radius: 8px; }
.ctv-asis b { color: var(--theme-gray-700); font-size: 0.85rem; }
.ctv-asis span { color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
.slidev-layout .ctv-cap { margin: 0.8rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

<!--
想定の質問

Q. 多重に起動させない仕組みを入れて、レプリカを 2 つにすればよいのでは?

A. はい、その方向が筋だと考えています。二重に動くと困るタスクには、すでに Laravel の onOneServer を入れて、1 つだけ動くようにしています。ただ、全部のタスクに入れ終えてはいないので、今は 1 つのまま do-not-disrupt で止まる回数を減らしています。

Q. 定期実行が実行されない可能性はないか?

A. はい、可能性はあります。Node の入れ替えで Pod が作り直されるあいだに時刻が来たタスクは実行されません。これは Fargate のときも OS のパッチで起きていたことで、Auto Mode では回数が増えます。そこで do-not-disrupt を付けて、入れ替えの回数を減らしています。なくすには、レプリカを 2 つにできるようにタスクを直すか、抜けたら困るタスクを Kubernetes の CronJob に分ける必要があります。
-->

---
title: "2. 事故の調査: Node の証拠の取り方"
# セキュリティの要件と、それぞれどう決めたか の 2 からリンクする。Appendix の 証拠の取り方 から戻ってくる
routeAlias: incident-investigation
---

Fargate では取れなかった <em>Node の証拠が取れる</em><br>ただし Node に入れないので、<em>Auto Mode の決まった手段で取る</em>

<div class="ii-grid">
  <div class="ii-card">
    <b class="ii-t">Node のログ</b>
    <p class="ii-how"><Link to="evidence-howto">NodeDiagnostic</Link></p>
  </div>
  <div class="ii-card">
    <b class="ii-t">ディスク</b>
    <p class="ii-how"><Link to="evidence-howto">EBS のスナップショット</Link></p>
  </div>
  <div class="ii-card">
    <b class="ii-t">メモリ</b>
    <p class="ii-how"><Link to="evidence-howto"><code>kubectl debug node</code></Link> + <a href="https://github.com/microsoft/avml" target="_blank">AVML</a></p>
  </div>
</div>

<div class="ii-foot">
  <div class="ii-box">
    <b class="ii-h">気をつけること</b>
    <p>Node は<em>最長 21 日で消える</em><br>証拠は残っているうちに早めに取る</p>
  </div>
  <div class="ii-box is-dec">
    <b class="ii-h">対応したこと</b>
    <p>調査用のイメージと、証拠を置く S3 を用意する<br>普段の Node のログは、Pod と同じ DaemonSet で集める</p>
  </div>
</div>

<div class="refs">

参考: [Troubleshoot EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-troubleshoot.html) / [Retrieve node logs for a managed node using kubectl and S3](https://docs.aws.amazon.com/eks/latest/userguide/auto-get-logs.html) / [Incident response and forensics](https://docs.aws.amazon.com/eks/latest/best-practices/incident-response-and-forensics.html) / [Amazon EC2 managed instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/amazon-ec2-managed-instances.html)

</div>


<style>
.ii-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin: 1.6rem 0 1.4rem; }
.ii-card { display: flex; flex-direction: column; align-items: center; gap: 0.8rem; padding: 1.7rem 0.8rem; border: 1.5px solid var(--theme-gray-300, #d1d5db); border-radius: 10px; background: #fff; text-align: center; }
.ii-t { color: var(--theme-text); font-size: 1.3rem; }
/* カードの中のリンクは赤にせず、下線だけでリンクと分かるようにする */
.slidev-layout .ii-how a, .slidev-layout .ii-how a code { color: var(--theme-navy); }
.slidev-layout .ii-how { margin: 0; font-weight: 700; color: var(--theme-navy); font-size: 1.05rem; }
/* 下の段は、左に気をつけること、右に対応したこと */
.ii-foot { display: grid; grid-template-columns: 1fr 1.6fr; gap: 1rem; }
.ii-box { padding: 1.1rem 1.3rem; border-left: 4px solid var(--theme-gray-500); background: var(--theme-gray-50); border-radius: 0 8px 8px 0; }
.ii-box.is-dec { border-left-color: var(--theme-red); background: var(--theme-red-50); }
.ii-h { display: block; margin-bottom: 0.4rem; color: var(--theme-gray-700); font-size: var(--theme-font-size-caption); }
.ii-box.is-dec .ii-h { color: var(--theme-red); }
.slidev-layout .ii-box p { margin: 0; font-size: 1rem; line-height: 1.7; }
.slidev-layout .ii-box.is-dec p { color: var(--theme-red); font-weight: 700; }
</style>

<!--
2 つ目は事故の調査です。

Fargate では Node に触れなかったので、事故のときに Node の証拠は取れませんでした。Auto Mode では取れます。ただし Node に SSH では入れないので、Auto Mode が用意している手段を使います。ログは NodeDiagnostic、ディスクは EBS のスナップショット、メモリは kubectl debug node です。

気をつける点は、Node が最長 21 日で消えることです。証拠は早めに取る必要があります。

そこで、調査用のイメージと証拠を置く S3 を先に用意しました。普段の Node のログは Pod のログと同じ DaemonSet で集めています。

想定の質問

Q. 普段から Node のログを集めているのに、NodeDiagnostic は要るのか?

A. 要ります。普段集めているのは、kubelet や containerd などの流れ続けるログです。NodeDiagnostic は、その時点の Node の状態をまとめて取ります。iptables のルールや接続の一覧のように、普段のログには出ないものが入ります。Node が生きているうちにしか取れないので、事故のときに取ります。

Q. 調査用の Pod は何に使うのか?

A. メモリを取るときだけ使います。kubectl debug node で調査用の Pod をその Node に立て、AVML でメモリを書き出します。ログは NodeDiagnostic、ディスクは EBS のスナップショットで取るので、Pod は立てません。
-->

---
title: "3. requests / limits: 実測で決め直す"
routeAlias: requests-limits
---

Node に Pod を詰めるので、*requests がそのまま Pod の置き場所を決める*

<svg class="req-fig" viewBox="0 0 760 268" role="img" aria-label="Fargate では Pod ごとに VM が立ち、requests は VM の大きさに切り上げられるので、requests が小さくても困らなかった。DaemonSet も載らない。Auto Mode では 1 つの Node に requests を見て Pod を詰め、DaemonSet が Node ごとに載る。2 vCPU の Node では約 0.65 vCPU を DaemonSet が使う。小さい requests のままだと、Node に詰めすぎるか、NodePool の上限に当たって Pending になる。実測で決め直した値は 3 つ。メモリは prod のピークに 1 割を足し、requests と limits を同じにする。CPU は requests をふだんの使用量にし、limits は外す。NodePool の上限は、requests の合計に DaemonSet と Node の数の積を足す。">
  <defs>
    <marker id="req-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" class="arrow-head" />
    </marker>
  </defs>
  <!-- Fargate: Pod ごとに VM が 1 つ -->
  <text class="row-h gray" x="6" y="10">Fargate</text>
  <g>
    <rect class="old" x="6" y="24" width="106" height="60" rx="8" />
    <text class="vm-t" x="59" y="38">VM 0.25 vCPU</text>
    <rect class="pod old-pod" x="24" y="50" width="70" height="24" rx="4" />
    <text class="pod-t" x="59" y="62">Pod 25m</text>
    <rect class="old" x="124" y="24" width="106" height="60" rx="8" />
    <text class="vm-t" x="177" y="38">VM 0.25 vCPU</text>
    <rect class="pod old-pod" x="142" y="50" width="70" height="24" rx="4" />
    <text class="pod-t" x="177" y="62">Pod 25m</text>
    <rect class="old" x="242" y="24" width="106" height="60" rx="8" />
    <text class="vm-t" x="295" y="38">VM 0.25 vCPU</text>
    <rect class="pod old-pod" x="260" y="50" width="70" height="24" rx="4" />
    <text class="pod-t" x="295" y="62">Pod 25m</text>
  </g>
  <text class="note start" x="6" y="102">Pod ごとに VM。小さい requests は切り上げられる</text>
  <line class="flow" x1="358" y1="54" x2="390" y2="54" marker-end="url(#req-arrow)" />
  <!-- Auto Mode: 1 つの Node に詰める -->
  <text class="row-h" x="400" y="10">Auto Mode</text>
  <rect class="node" x="400" y="24" width="354" height="60" rx="8" />
  <text class="vm-t start" x="410" y="38">Node 2 vCPU</text>
  <rect class="ds" x="408" y="50" width="113" height="24" rx="4" />
  <text class="ds-t" x="464" y="62">DaemonSet 0.65</text>
  <rect class="pod" x="525" y="50" width="44" height="24" rx="4" />
  <rect class="pod" x="573" y="50" width="70" height="24" rx="4" />
  <rect class="pod" x="647" y="50" width="30" height="24" rx="4" />
  <rect class="pod" x="681" y="50" width="62" height="24" rx="4" />
  <text class="note start" x="400" y="102">requests を見て詰める。DaemonSet が約 3 分の 1 を使う</text>
  <!-- そのままだと起きること -->
  <rect class="warn" x="6" y="120" width="748" height="30" rx="6" />
  <text class="warn-t" x="380" y="135">小さい requests のままだと、Node に詰めすぎるか、NodePool の上限に当たって Pending になる</text>
  <!-- 決め直した値 -->
  <text class="row-h red" x="6" y="170">実測で決め直した</text>
  <rect class="fixed" x="6" y="184" width="240" height="80" rx="8" />
  <text class="fixed-title" x="126" y="204">メモリ</text>
  <text class="fixed-key" x="126" y="226">requests ＝ limits</text>
  <text class="note" x="126" y="247">prod のピーク ＋ 1 割</text>
  <rect class="fixed" x="260" y="184" width="240" height="80" rx="8" />
  <text class="fixed-title" x="380" y="204">CPU</text>
  <text class="fixed-key" x="380" y="226">limits は外す</text>
  <text class="note" x="380" y="247">requests はふだんの使用量</text>
  <rect class="fixed" x="514" y="184" width="240" height="80" rx="8" />
  <text class="fixed-title" x="634" y="204">NodePool の上限</text>
  <text class="fixed-key" x="634" y="226">requests の合計</text>
  <text class="note" x="634" y="247">＋ DaemonSet × Node の数</text>
</svg>

<div class="refs">

参考: [Understand Fargate Pod configuration details](https://docs.aws.amazon.com/eks/latest/userguide/fargate-pod-configuration.html) / [Resource Management for Pods and Containers](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) / [Pod のメモリについては requests = limits にしろって偉い人が言ってました](https://zenn.dev/ntk221/articles/7ee645d6176432)

</div>

<style>
.req-fig { display: block; width: 100%; max-height: 20.5rem; margin-top: 0.6rem; color: var(--theme-text); }
.req-fig .row-h { fill: var(--theme-navy); font-size: 13px; font-weight: 700; dominant-baseline: central; }
.req-fig .row-h.gray { fill: var(--theme-gray-700); }
.req-fig .row-h.red { fill: var(--theme-red); }
.req-fig .note { fill: var(--theme-gray-700); font-size: 12px; text-anchor: middle; dominant-baseline: central; }
.req-fig .note.start { text-anchor: start; }
.req-fig .flow { stroke: var(--theme-gray-500); stroke-width: 2; }
.req-fig .arrow-head { fill: var(--theme-gray-500); }
/* Fargate は、この先使わないので点線のグレーで描く */
.req-fig rect.old { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 5 3; }
.req-fig .vm-t { fill: var(--theme-gray-700); font-size: 10.5px; text-anchor: middle; dominant-baseline: central; }
.req-fig .vm-t.start { text-anchor: start; }
.req-fig rect.node { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.req-fig rect.ds { fill: var(--theme-gray-500); }
.req-fig .ds-t { fill: #fff; font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.req-fig rect.pod { fill: var(--theme-navy); }
.req-fig rect.pod.old-pod { fill: var(--theme-gray-500); }
.req-fig .pod-t { fill: #fff; font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
/* そのままだと起きることを、上の比較と下の対応のあいだに帯で置く */
.req-fig rect.warn { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1; }
.req-fig .warn-t { fill: var(--theme-text); font-size: 12.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.req-fig rect.fixed { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.req-fig .fixed-title { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.req-fig .fixed-key { fill: var(--theme-red); font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
</style>

<!--
3 つ目は requests と limits です。次の NodePool を決める前に、Pod がどれだけ使うかを決めておく必要があります。

Fargate では Pod ごとに VM が立ち、requests は VM の大きさに切り上げられていました。小さい値でも困りませんでした。

Auto Mode では、スケジューラーが requests を見て Node に Pod を詰めます。DaemonSet も Node ごとに載ります。Fargate のときの値のままだと、Node に詰めすぎたり、NodePool の上限に当たって Pod が Pending になったりします。実際に dev で stg と同じ値を置いたら、Pending になりました。

そこで New Relic の実測をもとに決め直しました。メモリは prod のピークに 1 割を足し、requests と limits を同じにします。CPU は requests をふだんの使用量にし、limits は外しました。
【聞かれたら】値をどう決めたか (PHP のアプリの場合)

- working set (実際に使ったメモリ) のピークが PHP の memory_limit を超えていて、最初はメモリが足りないように見えた
- memory_limit が数えるのは PHP のヒープだけ。working set にはヒープ以外 (PHP 本体、拡張、opcache など) も入る
- ヒープ以外は、dev のアイドルの Laravel の worker で測ると 82〜87Mi だった (見積もりは約 70Mi)
- 決めた目安は 3 つ
  - コンテナのメモリは memory_limit ＋ 128Mi
  - Laravel の queue worker の --memory は memory_limit の 80〜90%
  - メモリは requests と limits を同じ値にし、CPU の limits は外す
-->

---
title: "4. Pod の置き場所: NodePool と NodeClass とは"
# Karpenter とは・EKS Auto Mode とは の NodePool の補足
routeAlias: nodepool
---

*NodePool* は「どんな Node を作ってよいか」、*NodeClass* は「AWS のどこにどう作るか」。2 つで 1 組

<svg class="np-fig" viewBox="0 0 760 300" role="img" aria-label="置き場所のない Pending の Pod が出ると、NodePool の条件(種類・世代、オンデマンドか Spot か、アーキテクチャ、taint、入れ替えの間隔)と、NodePool が nodeClassRef で指す NodeClass の設定(サブネット、セキュリティグループ、Node の IAM ロール、ディスク)に合う EC2 を NodeClaim として注文し、Node として参加させて Pod を置く">
  <defs>
    <marker id="np-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" class="arrow-head" />
    </marker>
  </defs>
  <!-- 置けない Pod -->
  <rect class="pod" x="6" y="125" width="104" height="50" rx="8" />
  <text class="pod-label" x="58" y="143">Pod</text>
  <text class="pod-sub" x="58" y="161">Pending</text>
  <line class="flow" x1="110" y1="150" x2="146" y2="150" marker-end="url(#np-arrow)" />
  <!-- NodePool: Kubernetes から見た条件 -->
  <rect class="rule" x="148" y="8" width="290" height="126" rx="10" />
  <text class="rule-title" x="293" y="30">NodePool</text>
  <text class="rule-lead" x="293" y="50">どんな Node を作ってよいか</text>
  <rect class="chip" x="162" y="64" width="128" height="26" rx="13" />
  <text class="chip-label" x="226" y="77">種類・世代</text>
  <rect class="chip" x="296" y="64" width="128" height="26" rx="13" />
  <text class="chip-label" x="360" y="77">オンデマンド / Spot</text>
  <rect class="chip" x="162" y="98" width="128" height="26" rx="13" />
  <text class="chip-label" x="226" y="111">amd64 / arm64</text>
  <rect class="chip" x="296" y="98" width="128" height="26" rx="13" />
  <text class="chip-label" x="360" y="111">taint・入れ替えの間隔</text>
  <!-- nodeClassRef -->
  <line class="ref" x1="293" y1="134" x2="293" y2="162" marker-end="url(#np-arrow)" />
  <text class="ref-label" x="303" y="152">nodeClassRef</text>
  <!-- NodeClass: AWS の設定 -->
  <rect class="cls" x="148" y="164" width="290" height="126" rx="10" />
  <text class="cls-title" x="293" y="186">NodeClass</text>
  <text class="rule-lead" x="293" y="206">AWS のどこにどう作るか</text>
  <rect class="chip cls-chip hot" x="162" y="220" width="128" height="26" rx="13" />
  <text class="chip-label hot" x="226" y="233">サブネット</text>
  <rect class="chip cls-chip" x="296" y="220" width="128" height="26" rx="13" />
  <text class="chip-label cls" x="360" y="233">セキュリティグループ</text>
  <rect class="chip cls-chip" x="162" y="254" width="128" height="26" rx="13" />
  <text class="chip-label cls" x="226" y="267">Node の IAM ロール</text>
  <rect class="chip cls-chip" x="296" y="254" width="128" height="26" rx="13" />
  <text class="chip-label cls" x="360" y="267">ディスク</text>
  <!-- 注文と Node -->
  <line class="flow" x1="438" y1="150" x2="474" y2="150" marker-end="url(#np-arrow)" />
  <rect class="claim" x="476" y="122" width="118" height="56" rx="8" />
  <text class="cls-title" x="535" y="142">NodeClaim</text>
  <text class="rule-note" x="535" y="162">EC2 を 1 台注文</text>
  <line class="flow" x1="594" y1="150" x2="624" y2="150" marker-end="url(#np-arrow)" />
  <rect class="node" x="626" y="100" width="128" height="100" rx="8" />
  <text class="cls-title" x="690" y="122">Node (EC2)</text>
  <rect class="pod" x="650" y="140" width="80" height="34" rx="5" />
  <text class="pod-label small" x="690" y="157">Pod</text>
</svg>

<div class="refs">

参考: [Create a Node Pool for EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html) / [Create a Node Class for Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/create-node-class.html)

</div>

<div class="rp-dec">
  <div class="rp-c"><b class="rp-h">Fargate では</b><span>Fargate プロファイルで行き先を選ぶ。Pod ごとに VM</span></div>
  <div class="rp-c"><b class="rp-h is-am">Auto Mode では</b><span>NodePool の条件に合う EC2 を作り、Pod を詰める</span></div>
  <div class="rp-c is-dec"><span>NodePool は汎用と重いバッチの 2 つ。dev と stg の汎用は Spot も使う</span></div>
</div>

<small class="rp-link"><Link to="nodepool-yaml">実際の NodePool →</Link></small>


<style>
.np-fig { display: block; width: 100%; max-height: 17rem; margin-top: 0.25rem; color: var(--theme-text); }
.np-fig .pod { fill: var(--theme-red); }
.np-fig .pod-label { fill: #fff; font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.np-fig .pod-sub { fill: #fff; font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.np-fig .pod-label.small { font-size: 12px; }
.np-fig .rule { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.np-fig rect.cls { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 2; }
.np-fig .claim { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.np-fig .node { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.np-fig .rule-title { fill: var(--theme-red); font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.np-fig .cls-title { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.np-fig .rule-lead { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.np-fig .rule-note { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.np-fig .chip { fill: #fff; stroke: var(--theme-red); stroke-width: 1.2; }
.np-fig .chip.cls-chip { stroke: var(--theme-navy); }
/* Node が置かれると pull できなくなるサブネットだけ強調する */
.np-fig .chip.hot { fill: var(--theme-red); stroke: var(--theme-red); }
.np-fig .chip-label { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.np-fig .chip-label.cls { fill: var(--theme-navy); }
.np-fig .chip-label.hot { fill: #fff; }
.np-fig .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.np-fig .ref { stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 4 3; }
.np-fig .ref-label { fill: var(--theme-navy); font-size: 10px; font-family: monospace; }
.np-fig .arrow-head { fill: var(--theme-gray-500); }
</style>

<!--
4 つ目は Pod の置き場所です。

Auto Mode では、NodePool と NodeClass の 2 つで、どんな Node を作るかを決めます。NodePool は「どんな Node を作ってよいか」です。インスタンスの種類や世代、オンデマンドか Spot か、を書きます。NodeClass は「AWS のどこにどう作るか」です。サブネットやセキュリティグループ、Node の IAM ロールを書きます。

置き場所のない Pod が出ると、Auto Mode はこの 2 つの条件に合う EC2 を 1 台注文し、Node として参加させて、Pod を置きます。

Fargate では、プロファイルで行き先を選び、Pod ごとに VM が立っていました。Auto Mode では、NodePool の条件に合う EC2 に Pod を詰めます。

NodePool は、汎用と重いバッチの 2 つに分けました。
-->

---
title: "4. Pod の置き場所: 実際の NodePool"
routeAlias: nodepool-yaml
---

*汎用*は Spot も使い、*重いバッチ*はオンデマンドの専用 Node に分ける

<div class="ctv-row">
<div>
<p class="ctv-h">汎用 (組み込みの general-purpose との差分)</p>

```yaml
kind: NodePool
metadata:
  name: general-purpose # [!code --]
  name: private-general # [!code ++]
spec:
  limits: { cpu: "32", memory: 96Gi } # [!code ++]
  template:
    spec:
      expireAfter: 336h # 14 日
      requirements:
        - key: karpenter.sh/capacity-type
          values: ["on-demand"] # [!code --]
          values: ["spot", "on-demand"] # [!code ++]
        - key: eks.amazonaws.com/instance-category
          values: ["c", "m", "r"]
        - key: eks.amazonaws.com/instance-generation
          operator: Gt
          values: ["4"]
  disruption:
    consolidationPolicy: WhenEmptyOrUnderutilized
    consolidateAfter: 30s
```

<p class="ctv-n"><code>limits</code> は Node の合計の上限。Pod の設定を間違えても、ここまでしか増えない</p>
<p class="ctv-n">Spot を使うのは <em>dev と stg の汎用だけ</em></p>

</div>
<div>
<p class="ctv-h">重いバッチ (汎用との差分)</p>

```yaml
metadata:
  name: private-general # [!code --]
  name: private-heavy-batch # [!code ++]
spec:
  template:
    spec:
      # 重いバッチの Pod だけ載せる # [!code ++]
      taints: # [!code ++]
        - key: workload-type # [!code ++]
          value: heavy-batch # [!code ++]
          effect: NoSchedule # [!code ++]
      requirements:
        - key: karpenter.sh/capacity-type
          values: ["spot", "on-demand"] # [!code --]
          values: ["on-demand"] # [!code ++]
  disruption:
    consolidationPolicy: WhenEmptyOrUnderutilized # [!code --]
    # 空いた Node だけ止める # [!code ++]
    consolidationPolicy: WhenEmpty # [!code ++]
```

<p class="ctv-n">Spot は通知から 2 分で回収される。長いジョブは途中で切られるので、オンデマンドに載せる</p>
</div>
</div>

<style>
.ctv-row { display: grid; grid-template-columns: 1.25fr 1fr; gap: 1.25rem; align-items: start; margin-top: 0.5rem; --slidev-code-font-size: 0.6rem; --slidev-code-line-height: 1.32; }
.slidev-layout .ctv-h { margin: 0 0 0.3rem; color: var(--theme-red); font-size: 0.85rem; font-weight: 700; }
.slidev-layout .ctv-n { margin: 0.4rem 0 0; font-size: 0.78rem; line-height: 1.5; }
</style>

<!--
実際の NodePool です。

左が汎用です。組み込みの general-purpose との違いを色で示しています。limits で、Node の合計の上限を決めました。Pod の設定を間違えても、ここまでしか増えません。dev と stg では、Spot も使うようにしています。

右が重いバッチです。taint を付けて、重いバッチの Pod だけが載るようにしました。Spot は通知から 2 分で回収されるので、長いジョブは途中で切られてしまいます。そのため、こちらはオンデマンドだけにしています。consolidation も、空いた Node だけを止める設定にしました。
-->

---
title: "5. IP の消費"
# それぞれどう決めたか の 5 からリンクする
routeAlias: ip-usage
---

Auto Mode では、*Pod の数より多く* VPC の IP を使う

<svg class="ip-fig" viewBox="0 20 760 210" role="img" aria-label="同じ 3 つの Pod を置いたときに、サブネットの IP がいくつ埋まるかの比較。Fargate は Pod ごとに 1 つで、3 個。Auto Mode は Node の IP が 1 つと、/28 の 16 個をまとめて取るので、少なくとも 17 個。16 個のうち Pod が使うのは 3 つで、残りの 13 個は前もって取った分">
  <text class="ip-l" x="0" y="42">Fargate</text>
  <text class="ip-s" x="0" y="62">Pod 3 つ → <tspan class="ip-n">3 個</tspan></text>
  <rect class="ip-c is-pod" x="150" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-pod" x="174" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-pod" x="198" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="222" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="246" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="270" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="294" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="318" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="342" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="366" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="390" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="414" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="438" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="462" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="486" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="510" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="534" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="558" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="582" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="606" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="630" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="654" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="678" y="30" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="702" y="30" width="20" height="28" rx="3"/>
  <text class="ip-l is-am" x="0" y="142">Auto Mode</text>
  <text class="ip-s" x="0" y="162">Pod 3 つ → <tspan class="ip-n is-am">17 個以上</tspan></text>
  <text class="ip-s" x="0" y="180">Node 1 + /28 の 16</text>
  <!-- /28 でまとめて取る 16 個を、上のかっこでくくる -->
  <path class="ip-br" d="M172 122 v-8 h384 v8"/>
  <text class="ip-bt" x="364" y="106">/28 (16 個) をまとめて取る</text>
  <rect class="ip-c is-node" x="150" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-pod" x="174" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-pod" x="198" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-pod" x="222" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="246" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="270" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="294" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="318" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="342" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="366" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="390" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="414" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="438" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="462" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="486" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="510" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-warm" x="534" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="558" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="582" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="606" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="630" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="654" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="678" y="130" width="20" height="28" rx="3"/>
  <rect class="ip-c is-free" x="702" y="130" width="20" height="28" rx="3"/>
  <text class="ip-ct" x="160" y="176">Node</text>
  <text class="ip-ct" x="208" y="176">Pod</text>
  <text class="ip-ct" x="400" y="176">前もって取った分 (13 個)</text>
  <!-- 凡例 -->
  <rect class="ip-c is-node" x="150" y="210" width="14" height="14" rx="2"/><text class="ip-lg" x="170" y="222">Node の IP</text>
  <rect class="ip-c is-pod" x="260" y="210" width="14" height="14" rx="2"/><text class="ip-lg" x="280" y="222">Pod の IP</text>
  <rect class="ip-c is-warm" x="366" y="210" width="14" height="14" rx="2"/><text class="ip-lg" x="386" y="222">前もって取った IP</text>
  <rect class="ip-c is-free" x="516" y="210" width="14" height="14" rx="2"/><text class="ip-lg" x="536" y="222">サブネットの空き</text>
</svg>

- まとめて取るのは、Pod を速く起動して 1 台に多く載せるため
- Pod が 16 個を超えると、次の 16 個を取る。使わなくなった IP も、しばらく持ってから返す (cooldown)
- サブネットが細切れで /28 が取れないときは、1 個ずつ (/32) 取る

<p class="ip-done"><em>移行の前にサブネットを見積もり、今のサブネットに収まることを確かめた</em></p>

<div class="refs">

参考: [Learn about VPC Networking and Load Balancing in EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html)

</div>


<style>
.ip-fig { display: block; width: 88%; margin: 0.4rem auto 0.2rem; color: var(--theme-text); }
.ip-fig .ip-l { fill: var(--theme-gray-700); font-size: 17px; font-weight: 700; }
.ip-fig .ip-l.is-am { fill: var(--theme-red); }
.ip-fig .ip-s { fill: var(--theme-muted); font-size: 12px; }
.ip-fig .ip-n { fill: var(--theme-gray-700); font-size: 14px; font-weight: 700; }
.ip-fig .ip-n.is-am { fill: var(--theme-red); }
.ip-fig .ip-c.is-free { fill: var(--theme-gray-100); stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1; }
.ip-fig .ip-c.is-pod { fill: var(--theme-red); }
.ip-fig .ip-c.is-node { fill: var(--theme-navy); }
/* 取ったが Pod に割り当てていない IP は、点線の枠だけにする */
.ip-fig .ip-c.is-warm { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 4 3; }
.ip-fig .ip-br { fill: none; stroke: var(--theme-red); stroke-width: 1.5; }
.ip-fig .ip-bt { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; }
.ip-fig .ip-ct { fill: var(--theme-muted); font-size: 11px; text-anchor: middle; }
.ip-fig .ip-lg { fill: var(--theme-muted); font-size: 12px; }
.slidev-layout .ip-fig + ul { width: 88%; margin: 0.3rem auto 0; }
.slidev-layout .ip-fig + ul li { font-size: var(--theme-font-size-body); }
.slidev-layout .ip-done { width: 88%; margin: 1rem auto 0; }
</style>

<!--
5 つ目は IP の消費です。

Auto Mode では、Pod の数より多く VPC の IP を使います。同じ 3 つの Pod を置いた場合、Fargate は Pod ごとに 1 つで、3 個です。Auto Mode は、Node の IP が 1 つと、16 個のまとまりを先に取るので、少なくとも 17 個になります。

まとめて取るのは、Pod を速く起動して、1 台に多く載せるためです。Pod が 16 個を超えると、次の 16 個を取ります。

移行の前にサブネットを見積もり、今のサブネットに収まることを確かめました。
-->

---
title: "6. Pod の分離: Pod Security Admission とは"
# 移行で新たに考えること の 6 (Pod の分離) からリンクする
routeAlias: pod-security
---

Pod の*危ない設定*を、*namespace のラベル*で止める Kubernetes 標準の仕組み

<div class="psa-wrap">
<div>

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: app
  labels:
    # 破ったら作らせない
    pod-security.kubernetes.io/enforce: baseline
    # 破っても作れるが、警告を出す
    pod-security.kubernetes.io/warn: restricted
```

<p class="psa-modes"><b>enforce</b>: 作らせない / <b>warn</b>: 警告を出す / <b>audit</b>: 監査ログに残す</p>

</div>
<div class="psa-grid">
  <div class="psa-row">
    <b class="psa-lv">privileged</b>
    <span class="psa-st"><b>何も止めない</b></span>
  </div>
  <div class="psa-row is-mid">
    <b class="psa-lv">baseline</b>
    <span class="psa-st"><b>Node に手が届く設定を止める</b>privileged のコンテナー、hostNetwork・hostPID・hostIPC、hostPath・hostPort、capabilities の追加</span>
  </div>
  <div class="psa-row is-hot">
    <b class="psa-lv">restricted</b>
    <span class="psa-st"><b>baseline に加えて、権限を絞ることを求める</b>root で動かさない、権限の昇格をさせない、capabilities を全部落とす、seccomp を RuntimeDefault にする</span>
  </div>
</div>
</div>

<div class="rp-dec">
  <div class="rp-c"><b class="rp-h">Fargate では</b><span>privileged・hostNetwork・hostPort を使えない。Pod ごとに VM</span></div>
  <div class="rp-c"><b class="rp-h is-am">Auto Mode では</b><span>どれも動く。同じ Node の Pod はカーネルを共有する</span></div>
</div>

<div class="refs">

参考: [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) / [Pod Security Admission](https://kubernetes.io/docs/concepts/security/pod-security-admission/) / [Simplify compute management with AWS Fargate](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html)

</div>


<style>
/* 左にラベルの書き方、右に 3 つのレベルを置く */
.psa-wrap { display: grid; grid-template-columns: 0.85fr 1.4fr; gap: 1.1rem; align-items: start; margin: 0.6rem 0 0.9rem; --slidev-code-font-size: 0.62rem; --slidev-code-line-height: 1.5; }
/* コードの上の余白をなくし、右の箱と上端をそろえる */
.psa-wrap .slidev-code-wrapper { margin-top: 0 !important; }
.slidev-layout .psa-modes { margin: 0.4rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); line-height: 1.6; }
/* 1 行が 1 つのレベル。左にレベルの名前、右に止めるもの */
.psa-grid { display: flex; flex-direction: column; gap: 0.45rem; }
.psa-row { display: grid; grid-template-columns: 6.5em 1fr; column-gap: 0.9rem; align-items: center; padding: 0.55rem 0.9rem; border: 1.5px solid var(--theme-gray-300, #d1d5db); border-radius: 10px; line-height: 1.5; }
.psa-row.is-mid { border-color: var(--theme-navy); background: var(--theme-gray-50); }
.psa-row.is-hot { border: 2px solid var(--theme-red); background: var(--theme-red-50); }
.psa-lv { color: var(--theme-navy); font-family: monospace; font-size: 0.9rem; }
.psa-row.is-hot .psa-lv { color: var(--theme-red); }
.psa-st { color: var(--theme-gray-700); font-size: var(--theme-font-size-caption); }
.psa-st b { display: block; color: var(--theme-text); font-size: 0.8rem; }
</style>

<!--
6 つ目は Pod の分離です。

Fargate では Pod ごとに VM が分かれていました。Auto Mode では同じ Node の Pod がカーネルを共有するので、Pod の危ない設定を止める必要があります。

使ったのは Kubernetes 標準の Pod Security Admission です。namespace のラベルでレベルを選びます。レベルは 3 つで、privileged は何も止めず、baseline は Node に手が届く設定を止め、restricted はさらに権限を絞ることを求めます。
-->

---
title: "6. Pod の分離: 対応したこと"
routeAlias: pod-security-decision
---

アプリの namespace は <em>restricted</em> に、Node のファイルを読む namespace は <em>privileged</em> にする

<div class="psd-row">
<div>
<p class="psd-h">アプリ → restricted</p>
<p class="psd-s">同じ Node の Pod はカーネルを共有するので、Node に手が届く設定を止める</p>

```yaml
metadata:
  name: api-stg
  labels:
    # いまは baseline で止め、
    pod-security.kubernetes.io/enforce: baseline
    # restricted を破る Pod を警告で洗い出す
    pod-security.kubernetes.io/warn: restricted
    pod-security.kubernetes.io/audit: restricted
```

<p class="psd-n">アプリの Pod は dev と stg で restricted を満たしていたので、<em>enforce も restricted に上げる</em></p>
</div>
<div>
<p class="psd-h">ログ収集 → privileged</p>
<p class="psd-s">Node の <code>/var/log</code> を hostPath で読むので、baseline でも動かない</p>

```yaml
metadata:
  name: fluent-bit
  labels:
    # この namespace だけ例外にする
    pod-security.kubernetes.io/enforce: privileged
    pod-security.kubernetes.io/warn: privileged
    pod-security.kubernetes.io/audit: privileged
```

<p class="psd-n">GuardDuty の namespace も privileged。AWS の管理で、設定を変えられない</p>
</div>
</div>

<style>
.psd-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; margin-top: 0.9rem; --slidev-code-font-size: 0.68rem; --slidev-code-line-height: 1.5; }
.slidev-layout .psd-h { margin: 0; color: var(--theme-red); font-size: 0.95rem; font-weight: 700; }
.slidev-layout .psd-s { margin: 0 0 0.3rem; color: var(--theme-gray-700); font-size: var(--theme-font-size-caption); line-height: 1.5; }
.slidev-layout .psd-n { margin: 0.4rem 0 0; font-size: 0.8rem; line-height: 1.5; }
</style>

<!--
決めたことは 2 つです。

アプリの namespace は、いちばん厳しい restricted にします。アプリの Pod は dev と stg で restricted を満たしていたので、変更なしで上げられます。

ログ収集の namespace は privileged にしました。Node のファイルを読むのに hostPath が要り、baseline でも動かないためです。GuardDuty も同じく privileged です。
-->

---
title: "7. Pod の認証: IRSA と Pod Identity"
# 移行で新たに考えること の 7 (Pod の認証) からリンクする
routeAlias: pod-auth
---

どちらも *ServiceAccount に IAM ロールを結びつける*仕組み。違うのは*認証情報をどこからもらうか*

<svg class="pa-fig" viewBox="0 0 760 262" role="img" aria-label="IRSA と Pod Identity を左右に並べて比べる。IRSA は、ServiceAccount のアノテーション eks.amazonaws.com/role-arn にロールを書く。Pod の SDK がトークンを持って STS の AssumeRoleWithWebIdentity を直接呼ぶ。ロールの信頼ポリシーには、クラスターごとの OIDC プロバイダーの URL と ServiceAccount の名前を書くので、クラスターを作り直すと書き換えが要る。Pod Identity は、EKS の API で関連付け (クラスター・namespace・ServiceAccount とロールの組) を作る。Pod の SDK は Node の DaemonSet の Pod Identity Agent に聞き、Agent が EKS Auth の AssumeRoleForPodIdentity を呼ぶ。ロールの信頼ポリシーには pods.eks.amazonaws.com を書き、どのクラスターでも同じになる">
  <defs>
    <marker id="pa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- 左: IRSA -->
  <rect class="panel" x="6" y="6" width="366" height="250" rx="10" />
  <text class="t-title" x="189" y="28">IRSA<tspan class="t-abbr" dx="6">(IAM Roles for Service Accounts)</tspan></text>
  <text class="t-row" x="22" y="56">ロールを書く場所</text>
  <rect class="where" x="22" y="66" width="334" height="40" rx="6" />
  <text class="t-main" x="189" y="79">ServiceAccount のアノテーション</text>
  <text class="t-code" x="189" y="96">eks.amazonaws.com/role-arn</text>
  <text class="t-row" x="22" y="128">認証情報のもらい方</text>
  <rect class="pod" x="22" y="140" width="90" height="44" rx="8" />
  <text class="t-pod" x="67" y="162">Pod (SDK)</text>
  <path class="arrow" d="M112,162 L204,162" marker-end="url(#pa-arrow)" />
  <text class="t-arrow" x="158" y="154">トークン</text>
  <rect class="aws" x="206" y="140" width="150" height="44" rx="8" />
  <text class="t-main" x="281" y="155">STS</text>
  <text class="t-api" x="281" y="172">AssumeRoleWithWebIdentity</text>
  <text class="t-row" x="22" y="206">ロールの信頼ポリシー</text>
  <text class="t-trust hot" x="22" y="228">クラスターごとの URL を書く</text>
  <text class="t-trust hot" x="22" y="244">クラスターを作り直すと、書き換えが要る</text>

  <!-- 右: Pod Identity -->
  <g v-click>
    <rect class="panel" x="388" y="6" width="366" height="250" rx="10" />
    <text class="t-title" x="571" y="28">Pod Identity</text>
    <text class="t-row" x="404" y="56">ロールを書く場所</text>
    <rect class="where" x="404" y="66" width="334" height="40" rx="6" />
    <text class="t-main" x="571" y="79">EKS の API の関連付け</text>
    <text class="t-sub" x="571" y="96">クラスター・namespace・ServiceAccount → ロール</text>
    <text class="t-row" x="404" y="128">認証情報のもらい方</text>
    <rect class="pod" x="404" y="140" width="56" height="44" rx="8" />
    <text class="t-pod" x="432" y="162">Pod</text>
    <path class="arrow" d="M460,162 L478,162" marker-end="url(#pa-arrow)" />
    <rect class="agent" x="480" y="140" width="112" height="44" rx="8" />
    <text class="t-main" x="536" y="155">Agent</text>
    <text class="t-sub" x="536" y="172">Node の DaemonSet</text>
    <path class="arrow" d="M592,162 L610,162" marker-end="url(#pa-arrow)" />
    <rect class="aws" x="612" y="140" width="134" height="44" rx="8" />
    <text class="t-main" x="679" y="155">EKS Auth</text>
    <text class="t-api" x="679" y="172">AssumeRoleForPodIdentity</text>
    <text class="t-row" x="404" y="206">ロールの信頼ポリシー</text>
    <text class="t-trust" x="404" y="228">pods.eks.amazonaws.com</text>
    <text class="t-trust" x="404" y="244">どのクラスターでも同じ</text>
  </g>
</svg>

<div class="rp-dec">
  <div class="rp-c"><b class="rp-h">Fargate では</b><span>IRSA だけ。Pod Identity は使えない</span></div>
  <div class="rp-c"><b class="rp-h is-am">Auto Mode では</b><span>Node があるので Pod Identity も使える。Agent は組み込み</span></div>
</div>


<div class="refs">

参考: [IAM roles for service accounts](https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html) / [Understand how EKS Pod Identity works](https://docs.aws.amazon.com/eks/latest/userguide/pod-id-how-it-works.html) / [Set up the Amazon EKS Pod Identity Agent](https://docs.aws.amazon.com/eks/latest/userguide/pod-id-agent-setup.html)

</div>


<style>
.pa-fig { display: block; width: 100%; max-height: 17rem; margin-top: 0.5rem; color: var(--theme-text); }
.pa-fig rect.panel { fill: none; stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1.5; }
.pa-fig rect.where { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.pa-fig rect.pod { fill: var(--theme-red); }
.pa-fig rect.agent { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; }
/* AWS の API は Auto Mode の図と同じ紺の点線 */
.pa-fig rect.aws { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 5 3; }
.pa-fig path.arrow { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
/* 略語の元の名前を、略語のすぐあとに小さく添える */
.pa-fig .t-abbr { fill: var(--theme-muted); font-size: 10px; font-weight: 400; }
.pa-fig .t-title { fill: var(--theme-navy); font-size: 16px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.pa-fig .t-row { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; dominant-baseline: central; }
.pa-fig .t-main { fill: var(--theme-navy); font-size: 12.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.pa-fig .t-sub { fill: var(--theme-gray-700); font-size: 10px; text-anchor: middle; dominant-baseline: central; }
.pa-fig .t-code { fill: var(--theme-gray-700); font-size: 10px; font-family: var(--theme-font-mono, ui-monospace, monospace); text-anchor: middle; dominant-baseline: central; }
.pa-fig .t-api { fill: var(--theme-gray-700); font-size: 9.5px; text-anchor: middle; dominant-baseline: central; }
.pa-fig .t-pod { fill: #fff; font-size: 12.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.pa-fig .t-arrow { fill: var(--theme-gray-700); font-size: 10px; text-anchor: middle; }
.pa-fig .t-trust { fill: var(--theme-navy); font-size: 12.5px; font-weight: 700; dominant-baseline: central; }
.pa-fig .t-trust.hot { fill: var(--theme-red); }

.slidev-layout .pa-note { margin: 0.25rem 0 0; font-size: 0.75rem; text-align: center; }
</style>


<!--
7 つ目は Pod の認証です。Pod から AWS の API を呼ぶときに、IAM ロールをどう渡すかの話です。

仕組みは 2 つあります。どちらも ServiceAccount に IAM ロールを結びつけますが、認証情報のもらい方が違います。

IRSA は、Pod がトークンを持って STS を直接呼びます。ロールの信頼ポリシーにクラスターごとの URL を書くので、クラスターを作り直すと書き換えが要ります。

Pod Identity は、Node にいる Agent が代わりに認証情報を取ってきます。信頼する相手はどのクラスターでも同じなので、書き換えは要りません。

Fargate は Node に Agent を置けないので、IRSA しか使えませんでした。Auto Mode では Pod Identity も選べるようになったので、寄せるかを検討しました。
-->
---
title: "7. Pod の認証: 対応したこと"
routeAlias: pod-auth-decision
---

<em>IRSA のまま</em>にした。Pod Identity は<em>得られるものが小さく、手間が増える</em>ので見送る

<div class="pd-wrap">
<div class="pd-col">
  <p class="pd-h">Pod Identity で得られるもの</p>
  <div class="pd-i"><b>クラスターを作り直しても、ロールを直さなくていい</b><small>作り直さない方針で、クラスターは 2 つだけ</small></div>
  <div class="pd-i"><b>セッションタグで権限を分けられる (ABAC)</b><small>今は求められていない</small></div>
  <div class="pd-i"><b>Pod から STS を直接呼ばない</b><small>STS の制限で困っていない</small></div>
  <div class="pd-i"><b>ロールの ARN をマニフェストに書かなくていい</b><small>書く場所が Terraform に移るだけ</small></div>
</div>
<div class="pd-col is-cost">
  <p class="pd-h">寄せるとかかるもの</p>
  <div class="pd-i"><b>IRSA を前提にしたアプリのコードを直す</b></div>
  <div class="pd-i"><b>一部のアプリの静的キーを Pod から外す</b></div>
  <div class="pd-i"><b>2 つの仕組みを並べて運用することになる</b><small>Secret を取ってくる部品のロール (19 個) は、いまの作りでは Pod Identity にできず、IRSA が残る</small></div>
  <div class="pd-i"><b>別アカウントの権限の管理が複雑になる</b><small>中継のロールを挟むロールチェーンになる (セッションは 1 時間まで)</small></div>
</div>
</div>

<p class="pd-re"><b>見直すきっかけ</b>クラスターを増やす・作り直す / Pod ごとに細かい権限を求められる</p>

<style>
.pd-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 1.4rem; align-items: start; margin-top: 0.9rem; }
.pd-col { display: flex; flex-direction: column; gap: 0.4rem; }
.slidev-layout .pd-h { margin: 0 0 0.1rem; color: var(--theme-gray-700); font-size: 0.9rem; font-weight: 700; }
.pd-col.is-cost .pd-h { color: var(--theme-red); }
/* 得られるものは灰、かかるものは赤の線で見分ける */
.pd-i { display: flex; flex-direction: column; padding: 0.35rem 0.8rem; border-left: 3px solid var(--theme-gray-300, #d1d5db); background: var(--theme-gray-50); border-radius: 0 8px 8px 0; line-height: 1.45; }
.pd-col.is-cost .pd-i { border-left-color: var(--theme-red); background: var(--theme-red-50); }
.pd-i b { font-size: 0.8rem; }
.pd-i small { color: var(--theme-gray-700); font-size: var(--theme-font-size-caption); }
.slidev-layout .pd-re { margin: 0.9rem 0 0; color: var(--theme-gray-700); font-size: var(--theme-font-size-caption); }
.pd-re b { margin-right: 0.8em; color: var(--theme-text); }
</style>

<!--
Auto Mode では Pod Identity も使えますが、IRSA のままにしました。

Pod Identity の良さは、クラスターを作り直してもロールを直さなくていいことなどです。ただ、今の構成ではどれも効き目が小さいと判断しました。

一方で、寄せるにはアプリのコードを直す必要があり、移せないロールも残るので、2 つの仕組みを並べて運用することになります。得られるものより手間が大きいので、見送りました。クラスターを増やすときなどに、もう一度検討します。

想定質問: Secret を取ってくる部品も、作りを変えれば Pod Identity にできるのでは

できます。いまは部品がアプリごとの ServiceAccount の代わりにロールを引き受けていて、この形は Pod Identity と一緒に使えません。部品自身に Pod Identity を付け、そこからアプリごとのロールを引き受ける形にすれば移せます。ただ、19 個のロールの信頼ポリシーと、SecretStore の設定を直す作業になるので、今回は見送りました。
-->

---
title: "8. ログ・監視: DaemonSet で集める"
# それぞれどう決めたか の 8 からリンクする
routeAlias: log-path
---

Fargate の組み込みの Fluent Bit の代わりに、*Node ごとに Fluent Bit を置く* (DaemonSet)

<div class="lds-row">
<div>
<p class="lds-h">DaemonSet の置き方 <small>Helm の values と、PriorityClass を足す</small></p>

```yaml
# Auto Mode の Node にだけ置く # [!code ++]
nodeSelector: # [!code ++]
  eks.amazonaws.com/compute-type: auto # [!code ++]
# 重いバッチの Node にも置く # [!code ++]
tolerations: # [!code ++]
  - key: workload-type # [!code ++]
    value: heavy-batch # [!code ++]
    effect: NoSchedule # [!code ++]
# 優先度をアプリより上にする。Node が埋まっていても入れる # [!code ++]
priorityClassName: node-log-collector # [!code ++]
---
# 自分で作る PriorityClass。アプリ (0) より上の値にする # [!code ++]
kind: PriorityClass # [!code ++]
metadata: # [!code ++]
  name: node-log-collector # [!code ++]
value: 900000 # [!code ++]
```

</div>
<div>
<p class="lds-h">ログの読み方と送り先 <small>Fluent Bit の設定を変える</small></p>

```ini
[INPUT] # [!code ++]
    Name tail # [!code ++]
    Path /var/log/containers/*.log # [!code ++]
    # 自分のログは読まない # [!code ++]
    Exclude_Path /var/log/containers/*_fluent-bit_*.log # [!code ++]
    # 先に起動した Pod のログも読む # [!code ++]
    Read_from_Head On # [!code ++]
[OUTPUT]
    Name cloudwatch_logs
    # Fargate と同じロググループ
    log_group_template /aws/eks/$namespace_name.$labels['environment']
    # environment のラベルがない Pod。New Relic には送らない
    log_group_name /aws/eks/fargate # [!code --]
    log_group_name eks-unlabeled-pods # [!code ++]
```

</div>
</div>

<div class="lds-done">
  <p>Node が埋まっていると DaemonSet の Pod は入れない。<em>アプリより高い優先度</em>にして、アプリの Pod をどかして入る</p>
  <p>ログは <em>Fargate のときと同じ CloudWatch Logs</em> へ送る。自前で用意した New Relic への転送の仕組みを、そのまま使うため</p>
</div>

<div class="refs">

参考: [fluent-bit (Helm chart)](https://github.com/fluent/helm-charts/tree/main/charts/fluent-bit)

</div>

<style>
/* 対応したことと、その理由を 1 行ずつ並べる */
.lds-done { margin-top: 0.9rem; }
.slidev-layout .lds-done p { margin: 0; font-size: 0.9rem; line-height: 1.7; }
.slidev-layout .lds-h { margin: 0 0 0.2rem; color: var(--theme-red); font-size: 0.85rem; font-weight: 700; }
.lds-h small { margin-left: 0.5em; color: var(--theme-muted); font-size: var(--theme-font-size-caption); font-weight: 400; }
.lds-row .slidev-code-wrapper { margin-top: 0 !important; }
.lds-row { display: grid; grid-template-columns: 1fr 1.25fr; gap: 1rem; align-items: start; margin: 0.25rem 0 0.5rem; --slidev-code-font-size: 0.62rem; --slidev-code-line-height: 1.35; }
</style>


<!--
8 つ目はログです。

Fargate では、組み込みの Fluent Bit が Pod のログを送ってくれていました。Auto Mode にはこれがないので、自分で Fluent Bit を DaemonSet として Node ごとに置きます。

気を付けたのは 2 つです。

1 つ目は優先度です。Auto Mode は、DaemonSet の Pod のためには Node を足しません。Node がアプリの Pod で埋まると、Fluent Bit が入れず、その Node のログが取れなくなります。そこで PriorityClass を作り、アプリより高い優先度を付けました。こうすると、スケジューラーがアプリの Pod を 1 つ別の Node へどかして、空いた場所に Fluent Bit を入れます。

2 つ目は送り先です。Fargate のときと同じ CloudWatch Logs のロググループに送っています。CloudWatch Logs から New Relic へ転送する仕組みを自前で用意しているので、それをそのまま使うためです。アラートも変えずに済みます。
-->
---
title: "9. ALB: 組み込みの ALB を作り、DNS で切り替える"
# それぞれどう決めたか の 9 からリンクする
routeAlias: alb-switch
clicks: 1
---

今の ALB は Auto Mode に*引き継げない*。*組み込みの係に ALB をもう 1 つ作らせて*、DNS で切り替える

<svg class="albf" viewBox="0 0 760 250" role="img" aria-label="DNS の向き先を、AWS Load Balancer Controller が作った今の ALB から、Auto Mode の組み込みが作った新しい ALB に切り替える。2 つの ALB は別々の Ingress から作られ、どちらも同じ Pod をターゲットにする。Pod は Fargate にあっても Node にあってもよい">
  <defs>
    <marker id="albf-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="hd-g" /></marker>
    <marker id="albf-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="hd-r" /></marker>
  </defs>
  <!-- DNS -->
  <rect class="box" x="10" y="92" width="140" height="66" rx="8" />
  <text class="t" x="80" y="118">DNS</text>
  <text class="mono" x="80" y="140">api.example.com</text>
  <!-- 今の ALB -->
  <rect class="box" x="262" y="14" width="230" height="88" rx="8" />
  <text class="t" x="377" y="40">今の ALB</text>
  <text class="sub" x="377" y="60">自分で入れた LB Controller が作った</text>
  <text class="mono" x="377" y="84">Ingress: api</text>
  <!-- 新しい ALB -->
  <rect class="box is-new" x="262" y="148" width="230" height="88" rx="8" />
  <text class="t is-new" x="377" y="174">Auto Mode 組み込みの ALB</text>
  <text class="sub" x="377" y="194">Ingress を足すと、組み込みの係が作る</text>
  <text class="mono" x="377" y="218">Ingress: api-auto</text>
  <!-- Pod -->
  <rect class="box" x="600" y="70" width="150" height="110" rx="8" />
  <text class="t" x="675" y="96">同じ Pod</text>
  <rect class="pod" x="622" y="110" width="46" height="26" rx="4" />
  <rect class="pod" x="682" y="110" width="46" height="26" rx="4" />
  <text class="sub" x="675" y="162">Fargate でも Node でも</text>
  <!-- ALB から Pod -->
  <line class="ln" x1="492" y1="58" x2="598" y2="104" marker-end="url(#albf-g)" />
  <line class="ln" x1="492" y1="192" x2="598" y2="148" marker-end="url(#albf-g)" />
  <!-- DNS から ALB -->
  <g :class="{ dim: $clicks >= 1 }">
    <line class="ln is-dash" x1="150" y1="110" x2="260" y2="62" marker-end="url(#albf-g)" />
    <text class="lbl" x="196" y="66">切り替え前</text>
  </g>
  <g v-click="1">
    <line class="ln is-new" x1="150" y1="140" x2="260" y2="188" marker-end="url(#albf-r)" />
    <text class="lbl is-new" x="196" y="194">切り替え後</text>
  </g>
</svg>

<div class="albf-done">
  <p>組み込みの ALB は <em>Fargate の Pod も</em>ターゲットにできた。ALB の切り替えと Node への移行を分けて進められる</p>
</div>

<style>
.albf { display: block; width: 100%; max-height: 17rem; margin-top: 0.75rem; }
.albf .box { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.albf .box.is-new { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.albf .t { fill: var(--theme-navy); font-size: 15px; font-weight: 700; text-anchor: middle; }
.albf .t.is-new { fill: var(--theme-red); }
.albf .sub { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; }
.albf .mono { fill: var(--theme-gray-700); font-size: 10.5px; font-family: monospace; text-anchor: middle; }
.albf .pod { fill: var(--theme-red); }
.albf .ln { stroke: var(--theme-gray-500); stroke-width: 1.5; fill: none; }
.albf .ln.is-dash { stroke-dasharray: 5 4; }
.albf .ln.is-new { stroke: var(--theme-red); stroke-width: 3; }
.albf .hd-g { fill: var(--theme-gray-500); }
.albf .hd-r { fill: var(--theme-red); }
.albf .lbl { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: middle; }
.albf .lbl.is-new { fill: var(--theme-red); }
.albf .dim { opacity: 0.35; }
.albf g.slidev-vclick-target:not(.slidev-vclick-hidden) { animation: albf-in 0.4s ease-out both; }
@keyframes albf-in { from { opacity: 0; } to { opacity: 1; } }
.albf-done { margin-top: 0.6rem; }
.slidev-layout .albf-done p { margin: 0; font-size: 0.9rem; line-height: 1.7; }
</style>

<!--
9 つ目は ALB です。

Fargate では、自分で入れた AWS Load Balancer Controller が ALB を作っていました。Auto Mode には ALB を作る係が組み込まれていますが、今ある ALB をそのまま引き継ぐことはできません。

そこで、組み込みの係に新しい ALB を作らせて、今の ALB と並べました。2 つの ALB は、同じ Pod をターゲットにします。

[click] 準備ができたら、DNS の向き先を新しい ALB に切り替えます。

新しい ALB は Fargate の Pod もターゲットにできたので、ALB の切り替えと Node への移行を別々に進められました。dev で切り替えながらリクエストを送り続けて測ったところ、失敗は 0 件でした。戻すときも、DNS を戻せば約 65 秒以内に戻ります。
-->

---
title: "9. ALB: 対応したこと"
routeAlias: alb-switch-code
---

ALB 全体の設定を *IngressClassParams* に移し、*Ingress をもう 1 つ*並べて作る

<div class="albc-row">
<div>
<p class="albc-h">ALB 全体の設定 <small>IngressClassParams と IngressClass を足す</small></p>

```yaml
apiVersion: eks.amazonaws.com/v1 # [!code ++]
kind: IngressClassParams # [!code ++]
metadata: # [!code ++]
  name: auto-mode-alb # [!code ++]
spec: # [!code ++]
  # Ingress の注釈から移す # [!code ++]
  group: { name: ingress } # [!code ++]
  scheme: internet-facing # [!code ++]
  certificateARNs: [arn:aws:acm:...] # [!code ++]
---
kind: IngressClass # [!code ++]
metadata: # [!code ++]
  name: auto-mode-alb # [!code ++]
spec: # [!code ++]
  controller: eks.amazonaws.com/alb # [!code ++]
  parameters: # [!code ++]
    kind: IngressClassParams # [!code ++]
    name: auto-mode-alb # [!code ++]
```

</div>
<div>
<p class="albc-h">新しい Ingress を足す <small>赤と緑は、今の Ingress との違い。今の Ingress は消さない</small></p>

```yaml
kind: Ingress
metadata:
  name: api # [!code --]
  name: api-auto # [!code ++]
  annotations:
    # ALB 全体の設定は、ここには書けない
    kubernetes.io/ingress.class: alb # [!code --]
    alb.ingress.kubernetes.io/group.name: api # [!code --]
    alb.ingress.kubernetes.io/scheme: internet-facing # [!code --]
    alb.ingress.kubernetes.io/certificate-arn: arn:aws:acm:... # [!code --]
    # ルールごとの設定は、そのまま使える
    alb.ingress.kubernetes.io/target-type: ip
    alb.ingress.kubernetes.io/healthcheck-path: /healthcheck
    alb.ingress.kubernetes.io/wafv2-acl-arn: arn:aws:wafv2:...
spec:
  ingressClassName: alb # [!code --]
  ingressClassName: auto-mode-alb # [!code ++]
```

</div>
</div>

<div class="albc-done">
  <p>今の Ingress は<em>消さずに残す</em>。DNS を戻せば、今の ALB にすぐ戻れる</p>
  <p>ALB に独自のタグを付けるなら、<em>クラスターのロールにタグを付ける権限を足す</em></p>
</div>

<div class="refs">

参考: [Create an IngressClass to configure an Application Load Balancer](https://docs.aws.amazon.com/eks/latest/userguide/auto-configure-alb.html) / [Amazon EKS Auto Mode cluster IAM role](https://docs.aws.amazon.com/eks/latest/userguide/auto-cluster-iam-role.html)

</div>

<style>
.albc-done { margin-top: 0.6rem; }
.slidev-layout .albc-done p { margin: 0; font-size: 0.9rem; line-height: 1.7; }
.slidev-layout .albc-h { margin: 0 0 0.2rem; color: var(--theme-red); font-size: 0.85rem; font-weight: 700; }
.albc-h small { margin-left: 0.5em; color: var(--theme-muted); font-size: var(--theme-font-size-caption); font-weight: 400; }
.albc-row .slidev-code-wrapper { margin-top: 0 !important; }
.albc-row { display: grid; grid-template-columns: 1fr 1.45fr; gap: 1rem; align-items: start; margin: 0.25rem 0 0.5rem; --slidev-code-font-size: 0.58rem; --slidev-code-line-height: 1.3; }
</style>

<!--
実際に足したものです。

左が ALB 全体の設定です。今までは Ingress の注釈に書いていた、グループの名前、インターネット向けかどうか、証明書などを、IngressClassParams というリソースに移します。IngressClass の controller に eks.amazonaws.com/alb と書くと、Auto Mode の組み込みの係が ALB を作ります。

右が Ingress です。今の Ingress を写して、名前を変えたものをもう 1 つ作りました。ALB 全体の注釈は消し、ヘルスチェックや WAF のようなルールごとの注釈はそのまま残します。ingressClassName を新しいクラスに向けると、新しい ALB ができます。

今の Ingress は消さずに残しているので、DNS を戻せば今の ALB に戻れます。

もう 1 つ、ALB には Env や Product のような独自のタグを付けています。AWS が用意したポリシーでは独自のタグを付けられないので、タグを付ける権限をクラスターのロールに足しました。
-->
