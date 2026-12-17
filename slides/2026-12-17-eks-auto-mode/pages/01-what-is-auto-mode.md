---
layout: section
title: '01'
toc: EKS Auto Mode とは
---

# EKS Auto Mode とは

---
title: Kubernetes の全体像
# 次の EKS の図と見比べるため、図の位置を動かさない
transition: none
---

Kubernetes は *Control Plane* と *Data Plane* でできている

<K8sArch :step="13">
  <a class="talk-card" href="https://talks.mozumasu.com/kubernetes-intro/" target="_blank" rel="noopener">
    <img :src="$asset('kubernetes-intro-cover.png')" alt="Kubernetesに爆速で入門したい! の表紙">
    <span>全体像はこちらで詳しく話しました →</span>
  </a>
</K8sArch>

<div class="refs">

参考: [クラスターのアーキテクチャ (Kubernetes 公式ドキュメント)](https://kubernetes.io/ja/docs/concepts/architecture/)

</div>

<!--
まず Kubernetes の全体像です。

Kubernetes は、Control Plane と Data Plane でできています。Control Plane はクラスター全体を管理する側で、Data Plane は Pod が実際に動く Node の側です。

全体像は、前に話した「Kubernetes に爆速で入門したい!」で詳しく説明しています。今日は、この 2 つに分かれていることだけ押さえてください。
-->

---
title: EKS だと何が変わる?
# 1 クリック目で選択肢を並べ、そのあと 1 クリックごとに 1 つ選んで、図をその構成に切り替える
clicks: 6
---

<em class="vt-cp">Control Plane</em> を AWS が管理してくれる

<K8sArch
  :step="13"
  eks
  :karpenter="$clicks === 4 ? 3 : 0"
  :automode="$clicks === 5"
  :fargate="$clicks >= 6"
  :dp-label="$clicks === 2 ? '自分で EC2 を用意して参加させる' : $clicks === 3 ? 'Node の作成・更新を AWS が手伝う' : '用意の仕方を選ぶ'"
>
  <dl>
    <div v-click="1"><dt>Data Plane</dt><dd>Node をどう用意するかは選べる
      <ul class="dp-opts">
        <li v-for="(o, i) in [
            { n: 'セルフマネージド', d: 'EC2 を自分で用意してクラスターに参加させる。更新も自分' },
            { n: 'マネージドノードグループ', d: 'バージョンを上げる指示は自分。Node の入れ替えは AWS がやる' },
            { n: 'Karpenter', d: 'Pod が Pending になると、合う EC2 を立てて Node を足す' },
            { n: 'EKS Auto Mode', d: 'Karpenter と標準のアドオンを AWS が動かし、Node の更新もやる' },
            { n: 'Fargate', d: 'Pod ごとに AWS が VM を用意する。Node を意識しない' },
          ]" :key="o.n" :class="{ 'is-cur': $clicks === i + 2, 'is-dim': $clicks >= 2 && $clicks !== i + 2 }">{{ o.n }}<small v-if="$clicks === i + 2" class="dp-desc">{{ o.d }}</small></li>
      </ul>
    </dd></div>
  </dl>
</K8sArch>

<style>
/* 選んだ選択肢の下に、1 行の説明を出す */
.dp-opts .dp-desc { display: block; margin: 0.1rem 0 0.3rem; color: var(--theme-text); font-weight: 400; font-size: var(--theme-font-size-caption); }
.vt-cp { display: inline-block; view-transition-name: control-plane; }
.slidev-layout .dp-opts { margin: 0.4rem 0 0; padding-left: 1.2rem; list-style: disc; font-size: var(--theme-font-size-caption); line-height: 1.7; }
/* いま図に出している用意の仕方を赤くし、ほかはグレーにする */
.slidev-layout .dp-opts li { transition: color 0.3s var(--theme-ease-out, ease-out); }
.slidev-layout .dp-opts li.is-dim { color: var(--theme-muted); }
.slidev-layout .dp-opts li.is-cur { color: var(--theme-red); font-weight: 700; }
</style>

<!--
EKS は Control Plane と Data Plane からなっています。Control Plane は AWS が管理してくれます。

[click] 選べるのは Data Plane で、Node をどう用意するかです。順に見ていきます。

[click] セルフマネージドは、EC2 を自分で用意してクラスターに参加させます。更新も自分でやります。

[click] マネージドノードグループは、バージョンを上げる指示は自分で出し、Node の入れ替えは AWS がやってくれます。

[click] Karpenter は、Pod が Pending になったら、合う EC2 を立てて Node を足してくれます。

[click] 今回の本題の Auto Mode は、Karpenter の仕組みに加えて、標準のアドオンや Node の更新まで AWS がやってくれます。

[click] Fargate は Pod ごとに VM を用意してくれるので、Node を意識しなくて済みます。
-->

---
title: Data Plane の選択肢
# Appendix の表から戻ってくる
routeAlias: dp-options
---

Node を*どこまで意識するか*<br>意識しないほど*できることは減る*

<small class="dp-note"><Link to="fargate">それぞれの説明 →</Link> / <Link to="dp-upgrade">バージョンアップの分担 (表) →</Link></small>

<svg class="dp-spectrum" viewBox="0 0 900 362" role="img" aria-label="Node を自分で運用するものから Node を意識しないものまで、セルフマネージド、マネージドノードグループ、Karpenter、EKS Auto Mode、Fargate の順に並び、それぞれの Data Plane の構成を小さな図で描く。セルフマネージドとマネージドノードグループは EC2 の Node、マネージドノードグループは Node をグループで囲む。Karpenter は新しい Node が足される。Auto Mode は Node の上の部分を AWS が管理する。Fargate は Pod ごとの VM。Node の中でできることは、EC2 の 3 つは制限なし、Auto Mode はほぼ自由で DaemonSet や特権コンテナが使える、Fargate は DaemonSet や特権コンテナが使えず制限が多い。クリックで、今回の移行として Fargate から EKS Auto Mode へ赤い矢印が引かれ、ほかの 3 つは薄くなる">
  <defs>
    <marker id="dp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
    <marker id="dp-mig-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--theme-red)" />
    </marker>
  </defs>
  <text class="end-label" x="22" y="36">Node を自分で運用</text>
  <text class="end-label is-right" x="878" y="36">Node を意識しない</text>
  <path class="bar" d="M24,62 H876" marker-start="url(#dp-arrow)" marker-end="url(#dp-arrow)" />
  <!-- 今回の移行に関係しない 3 つは、クリックで薄くする -->
  <g class="other" :class="{ 'is-dim': $clicks >= 1 }">
  <!-- セルフマネージド -->
  <circle class="dot" cx="100" cy="62" r="7" />
  <rect class="card" x="22" y="88" width="156" height="196" rx="10" />
  <text class="card-title" x="100" y="116">セルフマネージド</text>
  <rect class="dp" x="30" y="142" width="140" height="82" rx="6" />
  <rect class="node" x="36" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="41" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="44" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="70" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="57" y="196" width="16" height="12" rx="2" />
  <rect class="node" x="106" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="111" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="127" y="186" width="16" height="12" rx="2" />
  <text class="card-sub" x="100" y="244">EC2</text>
  <text class="card-mgmt" x="100" y="262">全部自分</text>
  <!-- マネージドノードグループ -->
  <circle class="dot" cx="275" cy="62" r="7" />
  <rect class="card" x="197" y="88" width="156" height="196" rx="10" />
  <text class="card-title" x="275" y="106">マネージド</text>
  <text class="card-title" x="275" y="126">ノードグループ</text>
  <rect class="dp" x="205" y="142" width="140" height="82" rx="6" />
  <rect class="node" x="211" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="216" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="219" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="245" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="232" y="196" width="16" height="12" rx="2" />
  <rect class="node" x="281" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="286" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="302" y="186" width="16" height="12" rx="2" />
  <rect class="group" x="208" y="146" width="134" height="74" rx="5" />
  <text class="card-sub" x="275" y="244">EC2</text>
  <text class="card-mgmt" x="275" y="262">入れ替えは AWS</text>
  <text class="card-note" x="275" y="278">(上げる指示は自分)</text>
  <!-- Karpenter -->
  <circle class="dot" cx="450" cy="62" r="7" />
  <rect class="card" x="372" y="88" width="156" height="196" rx="10" />
  <text class="card-title" x="450" y="116">Karpenter</text>
  <rect class="dp" x="380" y="142" width="140" height="82" rx="6" />
  <rect class="node" x="386" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="391" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="394" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="420" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="407" y="196" width="16" height="12" rx="2" />
  <rect class="node is-new" x="456" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="461" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="477" y="186" width="16" height="12" rx="2" />
  <text class="card-sub" x="450" y="244">EC2 <tspan class="new-t">+ 新しい Node</tspan></text>
  <text class="card-mgmt" x="450" y="262">台数の増減は自動</text>
  </g>
  <!-- EKS Auto Mode -->
  <circle class="dot is-hl" cx="625" cy="62" r="7" />
  <rect class="card is-hl" x="547" y="88" width="156" height="196" rx="10" />
  <text class="card-title is-hl" x="625" y="116">EKS Auto Mode</text>
  <rect class="dp" x="555" y="142" width="140" height="82" rx="6" />
  <rect class="node" x="561" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="566" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="569" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="595" y="176" width="16" height="12" rx="2" />
  <rect class="pod" x="582" y="196" width="16" height="12" rx="2" />
  <rect class="node" x="631" y="150" width="58" height="66" rx="4" />
  <rect class="kubelet" x="636" y="155" width="48" height="9" rx="2" />
  <rect class="pod" x="652" y="186" width="16" height="12" rx="2" />
  <rect class="managed" x="561" y="150" width="58" height="20" rx="3" />
  <rect class="managed" x="631" y="150" width="58" height="20" rx="3" />
  <text class="card-sub" x="625" y="244">EC2</text>
  <text class="card-mgmt is-hl" x="625" y="262">更新とアドオンも AWS</text>
  <!-- Fargate -->
  <circle class="dot" cx="800" cy="62" r="7" />
  <rect class="card" :class="{ 'is-hl': $clicks >= 1 }" x="722" y="88" width="156" height="196" rx="10" />
  <text class="card-title" :class="{ 'is-hl': $clicks >= 1 }" x="800" y="116">Fargate</text>
  <rect class="dp" x="730" y="142" width="140" height="82" rx="6" />
  <rect class="vm" x="736" y="148" width="60" height="34" rx="3" />
  <rect class="vm-sys" x="740" y="152" width="52" height="7" rx="2" />
  <rect class="pod" x="758" y="164" width="16" height="12" rx="2" />
  <rect class="vm" x="804" y="148" width="60" height="34" rx="3" />
  <rect class="vm-sys" x="808" y="152" width="52" height="7" rx="2" />
  <rect class="pod" x="826" y="164" width="16" height="12" rx="2" />
  <rect class="vm" x="736" y="186" width="60" height="34" rx="3" />
  <rect class="vm-sys" x="740" y="190" width="52" height="7" rx="2" />
  <rect class="pod" x="758" y="202" width="16" height="12" rx="2" />
  <rect class="vm" x="804" y="186" width="60" height="34" rx="3" />
  <rect class="vm-sys" x="808" y="190" width="52" height="7" rx="2" />
  <rect class="pod" x="826" y="202" width="16" height="12" rx="2" />
  <text class="card-sub" x="800" y="244">Pod ごとの VM</text>
  <text class="card-mgmt" x="800" y="262">Node を意識しない</text>
  <text class="card-note" x="800" y="278">(更新は Pod の作り直し)</text>
  <!-- 任せた代わりに、Node の中でできること -->
  <g>
  <text class="free-label" x="22" y="308">Node の中でできること</text>
  <rect class="free full" x="22" y="318" width="506" height="40" rx="4" />
  <text class="free-t" x="275" y="338">制限なし (DaemonSet・特権・GPU・Spot・ログイン)</text>
  <rect class="free most" x="547" y="318" width="156" height="40" rx="4" />
  <text class="free-t hl" x="625" y="330">ほぼ自由</text>
  <text class="free-t hl sub" x="625" y="347">DaemonSet・特権が使える</text>
  <rect class="free less" x="722" y="318" width="156" height="40" rx="4" />
  <text class="free-t" x="800" y="330">制限が多い</text>
  <text class="free-t sub" x="800" y="347">DaemonSet・特権が使えない</text>
  </g>
  <!-- 今回の移行: Fargate から Auto Mode へ。軸の上を、AWS に任せる側から 1 つ戻る -->
  <g v-click="1">
    <text class="mig-label" x="650" y="48">今回の移行</text>
    <path class="mig-arrow" d="M791,62 H640" marker-end="url(#dp-mig-arrow)" />
    <rect class="mig-tag" x="772" y="76" width="56" height="22" rx="11" />
    <text class="mig-tag-t" x="800" y="87">移行前</text>
    <rect class="mig-tag" x="597" y="76" width="56" height="22" rx="11" />
    <text class="mig-tag-t" x="625" y="87">移行後</text>
  </g>
</svg>

<div class="refs">

参考: [Manage compute resources by using nodes](https://docs.aws.amazon.com/eks/latest/userguide/eks-compute.html) / [Karpenter](https://karpenter.sh/)

</div>

<style>
.dp-spectrum { display: block; width: 95%; margin: 0.25rem auto 0; color: var(--theme-text); }
.dp-spectrum .end-label { fill: var(--theme-muted); font-size: 15px; font-weight: 700; }
.dp-spectrum .end-label.is-right { text-anchor: end; }
.dp-spectrum .bar { fill: none; stroke: var(--theme-gray-300); stroke-width: 3; }
.dp-spectrum .dot { fill: var(--theme-navy); }
.dp-spectrum .dot.is-hl { fill: var(--theme-red); }
.dp-spectrum .card { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 2; }
.dp-spectrum .card.is-hl { stroke: var(--theme-red); stroke-width: 3; }
.dp-spectrum .card-title { fill: currentColor; font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dp-spectrum .card-title.is-hl, .dp-spectrum .card-mgmt.is-hl { fill: var(--theme-red); }
/* 6 枚目の Data Plane の図を縮めて描く */
.dp-spectrum .dp { fill: none; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.dp-spectrum .node { fill: #fff; stroke: currentColor; stroke-width: 1.5; }
.dp-spectrum .node.is-new { stroke: var(--theme-red); stroke-dasharray: 4 3; }
.dp-spectrum .kubelet { fill: var(--theme-indigo); }
/* マネージドノードグループは、Node をまとめて扱うグループで囲む */
.dp-spectrum .group { fill: none; stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 4 3; }
/* Auto Mode は Node の OS・kubelet なども AWS が管理する */
.dp-spectrum .managed { fill: rgba(217, 217, 217, 0.9); stroke: var(--theme-gray-500); stroke-dasharray: 3 2; }
.dp-spectrum .new-t { fill: var(--theme-red); font-weight: 700; }
/* Fargate は Pod ごとの VM。中の kubelet なども AWS が管理する */
.dp-spectrum .vm { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.dp-spectrum .vm-sys { fill: var(--theme-gray-300); }
.dp-spectrum .pod { fill: var(--theme-red); }
.dp-spectrum .card-sub { fill: var(--theme-muted); font-size: 13px; text-anchor: middle; }
.dp-spectrum .card-mgmt { fill: currentColor; font-size: 13px; font-weight: 700; text-anchor: middle; }
.dp-spectrum .card-note { fill: currentColor; font-size: 12px; font-weight: 700; text-anchor: middle; }
.dp-spectrum .free-label { fill: var(--theme-muted); font-size: 12px; font-weight: 700; }
.dp-spectrum .free.full { fill: var(--theme-gray-100); }
.dp-spectrum .free.most { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.dp-spectrum .free.less { fill: #fff; stroke: var(--theme-gray-500); stroke-dasharray: 4 3; }
.dp-spectrum .free-t { fill: currentColor; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dp-spectrum .free-t.hl { fill: var(--theme-red); }
.dp-spectrum .free-t.sub { font-size: 10px; }
.dp-spectrum .other { transition: opacity 0.4s var(--theme-ease-out, ease-out); }
.dp-spectrum .other.is-dim { opacity: 0.3; }
.dp-spectrum .mig-label { fill: var(--theme-red); font-size: 14px; font-weight: 700; text-anchor: middle; }
.dp-spectrum .mig-arrow { fill: none; stroke: var(--theme-red); stroke-width: 4; }
.dp-spectrum .mig-tag { fill: var(--theme-red); }
.dp-spectrum .mig-tag-t { fill: #fff; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dp-note { display: block; position: relative; z-index: 1; height: 1.4rem; margin: -0.6rem 0 -1.4rem; text-align: right; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

<!--
いま見た選択肢を、Node をどこまで意識するかの順に左から並べました。右へ行くほど、Node を意識しなくて済みます。

その代わり、意識しないほど Node の中でできることは減ります。Fargate では DaemonSet や特権コンテナが使えませんが、Auto Mode なら使えます。

[click] 今回は、この Fargate から Auto Mode へ、1 つ左に戻る移行をしました。Node は見えるようになりますが、Node の更新とアドオンは AWS がやってくれます。Fargate では、更新のたびに Pod を自分で作り直していました。
-->

