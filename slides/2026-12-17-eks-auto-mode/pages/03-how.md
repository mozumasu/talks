---
layout: section
title: '04'
toc: 移行の進め方
---

# 移行の進め方

---
title: Pod を Fargate から Node に移す
routeAlias: move-pods
---

Pod の行き先は*作る時点*で決まる。*注釈*があると、Fargate プロファイルに合っても *Auto Mode の Node へ*

<svg class="move-fig" viewBox="0 0 760 330" role="img" aria-label="Pod を作ると、まず EKS の webhook が、注釈がなく Fargate プロファイルに合うかを見る。合えば fargate-scheduler に書き換えられて Fargate で動き、ここで行き先が決まるので Auto Mode は関わらない。合わなければふつうのスケジューラーが今ある Node から置き場所を探し、置けなければ Auto Mode が Node を立てる。移すには、Pod に compute-type: ec2 の注釈を付けて同期する。注釈があると、プロファイルに合っても webhook は Fargate に送らないので、作り直した Pod は ② ③ で Node へ行く。動いていた Fargate の Pod は Deployment のローリングアップデートで入れ替わり、注釈を外せば Fargate に戻る。注釈だけだと残っていた Fargate の Node に割り当てられて UnsupportedPodSpec で失敗したので、nodeSelector も付ける">
  <defs>
    <marker id="move-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" class="arrow-head" />
    </marker>
  </defs>
  <!-- 作る -->
  <rect class="pod" x="6" y="78" width="96" height="50" rx="8" />
  <text class="pod-t" x="54" y="103">Pod を作る</text>
  <line class="flow" x1="102" y1="103" x2="128" y2="103" marker-end="url(#move-arrow)" />
  <!-- ① webhook -->
  <rect class="step" x="130" y="64" width="160" height="78" rx="8" />
  <text class="num" x="146" y="82">①</text>
  <text class="step-t" x="218" y="84">EKS の webhook</text>
  <text class="step-n" x="210" y="108">注釈がなく、Fargate の</text>
  <text class="step-n" x="210" y="126">プロファイルに合う?</text>
  <!-- 合う: Fargate -->
  <path class="flow" d="M290,84 H330 V36 H360" marker-end="url(#move-arrow)" />
  <text class="br" x="336" y="28">合う</text>
  <rect class="fg" x="362" y="10" width="200" height="54" rx="8" />
  <text class="step-t" x="462" y="30">fargate-scheduler へ</text>
  <text class="step-n" x="462" y="50">ここで決まる</text>
  <line class="flow" x1="562" y1="37" x2="592" y2="37" marker-end="url(#move-arrow)" />
  <rect class="vm" x="594" y="10" width="160" height="54" rx="8" />
  <text class="step-t" x="674" y="30">Fargate の VM</text>
  <text class="step-n" x="674" y="50">Auto Mode は関わらない</text>
  <!-- 合わない: ② → ③ -->
  <path class="flow" d="M290,122 H330 V168 H360" marker-end="url(#move-arrow)" />
  <text class="br" x="284" y="186">合わない</text>
  <rect class="step" x="362" y="140" width="200" height="56" rx="8" />
  <text class="num" x="376" y="156">②</text>
  <text class="step-t" x="470" y="158">ふつうのスケジューラー</text>
  <text class="step-n" x="462" y="180">今ある Node から探す</text>
  <line class="flow" x1="562" y1="168" x2="592" y2="168" marker-end="url(#move-arrow)" />
  <rect class="am" x="594" y="140" width="160" height="56" rx="8" />
  <text class="num red" x="608" y="156">③</text>
  <text class="step-t red" x="682" y="158">Auto Mode</text>
  <text class="step-n" x="674" y="180">置けなければ Node を立てる</text>
  <!-- 移し方 -->
  <line class="sep" x1="6" y1="222" x2="754" y2="222" />
  <text class="sec" x="6" y="244">移し方</text>
  <rect class="chip" x="64" y="232" width="152" height="26" rx="13" />
  <text class="chip-t" x="140" y="245">1. Pod に注釈を付ける</text>
  <line class="flow" x1="216" y1="245" x2="234" y2="245" marker-end="url(#move-arrow)" />
  <rect class="chip" x="236" y="232" width="170" height="26" rx="13" />
  <text class="chip-t" x="321" y="245">2. 同期して Pod を作り直す</text>
  <line class="flow" x1="406" y1="245" x2="424" y2="245" marker-end="url(#move-arrow)" />
  <rect class="chip done" x="426" y="232" width="328" height="26" rx="13" />
  <text class="chip-t white" x="590" y="245">プロファイルを消さずに Auto Mode の Node で Ready</text>
  <text class="foot red" x="380" y="278">注釈 compute-type: ec2 があると、プロファイルに合っても①で「合わない」→ ②③ で Node へ</text>
  <text class="foot" x="380" y="300">動いていた Fargate の Pod は、ローリングアップデートで入れ替わる。注釈を外せば Fargate に戻る</text>
  <text class="foot" x="380" y="320">注釈だけだと、残っていた Fargate の Node に割り当てられ UnsupportedPodSpec で失敗した。nodeSelector (compute-type: auto) も付ける</text>
</svg>

<p class="move-cap">実際に変えるところ: <Link to="compute-type-values">values の 1 行</Link></p>

<div class="refs">

参考: [Define which Pods use AWS Fargate when launched](https://docs.aws.amazon.com/eks/latest/userguide/fargate-profile.html) / [Karpenter: Scheduling](https://karpenter.sh/docs/concepts/scheduling/) / <Link to="scheduler-name">webhook と 2 つのスケジューラー</Link>

</div>

<style>
.move-fig { display: block; width: 100%; max-height: 20rem; margin-top: 0.5rem; color: var(--theme-text); }
.move-cap { margin: 0.25rem 0 0; font-size: 0.7rem; color: var(--theme-muted); }
.move-fig .pod { fill: var(--theme-red); }
.move-fig .pod-t { fill: #fff; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.move-fig .step { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.move-fig .fg { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.move-fig .vm { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 5 3; }
.move-fig .am { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.move-fig .num { fill: var(--theme-navy); font-size: 14px; font-weight: 700; dominant-baseline: central; }
.move-fig .num.red { fill: var(--theme-red); }
.move-fig .step-t { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.move-fig .step-t.red { fill: var(--theme-red); }
.move-fig .step-n { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.move-fig .br { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; }
.move-fig .flow { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.move-fig .arrow-head { fill: var(--theme-gray-500); }
.move-fig .sep { stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1; }
.move-fig .sec { fill: currentColor; font-size: 13px; font-weight: 700; dominant-baseline: central; }
.move-fig rect.chip { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; }
.move-fig rect.chip.done { fill: var(--theme-red); }
.move-fig .chip-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.move-fig .chip-t.white { fill: #fff; }
.move-fig .foot { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.move-fig .foot.red { fill: var(--theme-red); font-weight: 700; }
</style>

<!--
ここからは、移行の進め方です。まず、Pod を Fargate から Node に移す仕組みです。

Pod の行き先は、Pod を作る時点で決まります。Pod を作ると、まず EKS の webhook が見ます。Fargate プロファイルに合う Pod は、Fargate 用のスケジューラーに回されて、Fargate で動きます。合わない Pod は、ふつうのスケジューラーが今ある Node から置き場所を探します。置けなければ、Auto Mode が Node を立てます。

ここで、Pod に compute-type: ec2 という注釈を付けておくと、プロファイルに合っていても、webhook は Fargate に回しません。つまり、プロファイルを消さずに、Pod を Node へ移せます。

移し方は、Pod に注釈を付けて、同期して Pod を作り直すだけです。ローリングアップデートで入れ替わります。注釈を外せば、Fargate に戻ります。

1 つ注意があります。注釈だけだと、残っていた Fargate の Node に割り当てられて失敗しました。そのため、nodeSelector も一緒に付けています。
-->

---
title: 実際の変更は values の 1 行
routeAlias: compute-type-values
---

アプリの values を *1 行*変えて同期するだけ。chart が*注釈*と *nodeSelector* を付ける

<div class="ctv-row">
<div>
<p class="ctv-h">変えるところ (アプリの values)</p>

```yaml
overrides:
  stg:
    # 既定は fargate
    computeType: ec2
```

<p class="ctv-n">環境ごとにも、Web API・非同期ジョブなどワークロードごとにも変えられる</p>
<p class="ctv-n">戻すときは <code>fargate</code> に戻して同期する</p>
</div>
<div>
<p class="ctv-h">chart が作る Pod の template</p>

```yaml
metadata:
  annotations:
    # webhook が Fargate に送らなくなる
    eks.amazonaws.com/compute-type: ec2
spec:
  nodeSelector:
    # 残っている Fargate の Node に置かせない
    eks.amazonaws.com/compute-type: auto
  # Fargate の taint の toleration は外れる
```

</div>
</div>

<p class="ctv-cap"><em>Pod を 1 つずつ Fargate に戻せるように</em>、Fargate プロファイルは残したままにする</p>

<style>
.ctv-row { display: grid; grid-template-columns: 1fr 1.5fr; gap: 1.5rem; align-items: start; margin-top: 0.75rem; --slidev-code-font-size: 0.8rem; --slidev-code-line-height: 1.5; }
.slidev-layout .ctv-h { margin: 0 0 0.3rem; color: var(--theme-red); font-size: 0.85rem; font-weight: 700; }
.slidev-layout .ctv-n { margin: 0.4rem 0 0; font-size: 0.8rem; line-height: 1.5; }
.slidev-layout .ctv-cap { margin: 1rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

<!--
実際に変えるのは、アプリの values の 1 行です。

左が変えるところです。computeType を ec2 にして同期すると、右のように、chart が注釈と nodeSelector を Pod に付けます。

環境ごとにも、Web API や非同期ジョブのようなワークロードごとにも変えられます。戻すときは、fargate に戻して同期します。

Fargate プロファイルは残したままにしています。Pod を 1 つずつ Fargate に戻せるようにするためです。
-->

---
title: 移行の手順
routeAlias: migration-steps
---

<!-- dev で確かめて stg で使う手順。Pod の注釈で 1 つずつ移し、Fargate プロファイルは最後に消す。
     クリックごとに 1 段ずつ出し、下の小さい図で Pod が Fargate から Node へ移っていく様子を見せる -->

クラスターは作り直さず、*Pod の注釈*で 1 つずつ Fargate から Node へ移す

<svg class="ms-fig" viewBox="0 0 760 330" role="img" aria-label="移行の手順。1 Auto Mode を有効にする: IAM ロールに権限を足す。2 Node を用意する: 組み込みの NodePool は設定を変えられないので、NodeClass と NodePool を自分で apply する。試しの Pod で Node を立て、ログと監視の DaemonSet が動くかを見る。3 注釈で 1 つずつ移す: 移したばかりの Pod が追い出されないよう、先に consolidation を止める。次に ALB の DNS を組み込みの ALB に切り替える。そのあと、Pod に compute-type: ec2 の注釈を付けて同期する。4 Fargate を片付ける: プロファイルは最後まで残し、全部移して 1〜2 営業日見てから消す。system は最後で、coredns は先に Node へ移す。戻すときは注釈を外して同期する。プロファイルを消したあとも、作り直して restart で戻せた">
  <defs>
    <marker id="ms-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- 凡例 -->
  <rect class="pod base" x="380" y="4" width="14" height="10" rx="2" />
  <text class="lg" x="398" y="9">基盤の Pod</text>
  <rect class="pod app" x="466" y="4" width="14" height="10" rx="2" />
  <text class="lg" x="484" y="9">アプリの Pod</text>
  <rect class="pod ds" x="560" y="4" width="14" height="10" rx="2" />
  <text class="lg" x="578" y="9">DaemonSet (ログ・監視)</text>

  <!-- 1. Auto Mode を有効にする -->
  <g>
    <rect class="card" x="0" y="22" width="178" height="250" rx="10" />
    <text class="num" x="14" y="44">1</text>
    <text class="title" x="30" y="44">Auto Mode を有効化</text>
    <text class="area" x="10" y="68">Fargate</text>
    <rect class="vm" x="10" y="76" width="50" height="34" rx="4" /><rect class="pod base" x="18" y="86" width="34" height="14" rx="2" />
    <rect class="vm" x="64" y="76" width="50" height="34" rx="4" /><rect class="pod base" x="72" y="86" width="34" height="14" rx="2" />
    <rect class="vm" x="118" y="76" width="50" height="34" rx="4" /><rect class="pod app" x="126" y="86" width="34" height="14" rx="2" />
    <text class="area" x="10" y="128">Node</text>
    <text class="none" x="89" y="155">まだない</text>
    <text class="note" x="10" y="200">IAM ロールに権限を足す</text>
    <text class="note" x="10" y="218">(EC2・EBS・ALB を作る権限)</text>
  </g>
  <path class="step-arrow" d="M180,147 H192" marker-end="url(#ms-arrow)" />

  <!-- 2. Node を用意する -->
  <g v-click="1">
    <rect class="card" x="194" y="22" width="178" height="250" rx="10" />
    <text class="num" x="208" y="44">2</text>
    <text class="title" x="224" y="44">Node を用意する</text>
    <text class="area" x="204" y="68">Fargate</text>
    <rect class="vm" x="204" y="76" width="50" height="34" rx="4" /><rect class="pod base" x="212" y="86" width="34" height="14" rx="2" />
    <rect class="vm" x="258" y="76" width="50" height="34" rx="4" /><rect class="pod base" x="266" y="86" width="34" height="14" rx="2" />
    <rect class="vm" x="312" y="76" width="50" height="34" rx="4" /><rect class="pod app" x="320" y="86" width="34" height="14" rx="2" />
    <text class="area" x="204" y="128">Node</text>
    <g class="pop">
      <rect class="node" x="204" y="136" width="158" height="38" rx="5" />
      <rect class="pod ds" x="212" y="148" width="30" height="14" rx="2" /><rect class="pod ds" x="246" y="148" width="30" height="14" rx="2" />
    </g>
    <text class="note em" x="204" y="192">組み込みは設定を変えられない</text>
    <text class="note" x="204" y="208">→ NodeClass と NodePool を</text>
    <text class="note" x="204" y="224">自分で apply する</text>
    <text class="note" x="204" y="240">試しの Pod で Node を立て、</text>
    <text class="note" x="204" y="256">ログ・監視が動くかを見る</text>
  </g>
  <path v-click="1" class="step-arrow" d="M374,147 H386" marker-end="url(#ms-arrow)" />

  <!-- 3. 注釈で 1 つずつ移す -->
  <g v-click="2">
    <rect class="card" x="388" y="22" width="178" height="250" rx="10" />
    <text class="num" x="402" y="44">3</text>
    <text class="title" x="418" y="44">注釈で 1 つずつ移す</text>
    <text class="area" x="398" y="68">Fargate</text>
    <rect class="vm" x="506" y="76" width="50" height="34" rx="4" /><rect class="pod app" x="514" y="86" width="34" height="14" rx="2" />
    <text class="area" x="398" y="128">Node</text>
    <rect class="node" x="398" y="136" width="158" height="38" rx="5" />
    <rect class="pod ds" x="406" y="148" width="30" height="14" rx="2" /><rect class="pod ds" x="440" y="148" width="30" height="14" rx="2" />
    <g class="pop">
      <rect class="pod base" x="474" y="148" width="30" height="14" rx="2" /><rect class="pod base" x="508" y="148" width="30" height="14" rx="2" />
    </g>
    <text class="note em" x="398" y="192">consolidation を先に止める</text>
    <text class="note" x="398" y="208">(移した Pod が追い出される)</text>
    <text class="note" x="398" y="224">ALB の DNS を切り替える</text>
    <text class="note" x="398" y="240">注釈を付けて同期</text>
    <text class="note mono" x="398" y="256">compute-type: ec2</text>
  </g>
  <path v-click="2" class="step-arrow" d="M568,147 H580" marker-end="url(#ms-arrow)" />

  <!-- 4. Fargate を片付ける -->
  <g v-click="3">
    <rect class="card done" x="582" y="22" width="178" height="250" rx="10" />
    <text class="num" x="596" y="44">4</text>
    <text class="title" x="612" y="44">Fargate を片付ける</text>
    <text class="area" x="592" y="68">Fargate</text>
    <text class="none" x="671" y="95">なくなる</text>
    <text class="area" x="592" y="128">Node</text>
    <rect class="node" x="592" y="136" width="158" height="38" rx="5" />
    <rect class="pod ds" x="598" y="148" width="28" height="14" rx="2" /><rect class="pod ds" x="629" y="148" width="28" height="14" rx="2" />
    <rect class="pod base" x="660" y="148" width="28" height="14" rx="2" /><rect class="pod base" x="691" y="148" width="28" height="14" rx="2" />
    <g class="pop"><rect class="pod app" x="722" y="148" width="22" height="14" rx="2" /></g>
    <text class="note em" x="592" y="200">プロファイルは最後まで残す</text>
    <text class="note" x="592" y="218">1〜2 営業日 見てから消す</text>
    <text class="note" x="592" y="236">system は最後</text>
    <text class="note" x="592" y="254">(coredns は先に Node へ)</text>
  </g>

  <!-- 戻すとき -->
  <g v-click="3">
    <rect class="back" x="0" y="286" width="760" height="38" rx="8" />
    <text class="back-t" x="380" y="305">戻すとき: 注釈を外して同期。プロファイルを消したあとも、作り直して restart で戻せた (約 12 秒で ACTIVE)</text>
  </g>
</svg>

<p class="ms-cap">dev の測定: Web API は入れ替えでは止まらず、止まったのは consolidation が Pod を追い出したとき (約 86 秒) / 仕組み: <Link to="move-pods">Pod を Fargate から Node に移す</Link> / <Link to="cluster-role">ロールに足す権限</Link></p>

<div class="refs">

参考: [Enable EKS Auto Mode on an existing cluster](https://docs.aws.amazon.com/eks/latest/userguide/auto-enable-existing.html) / [Define which Pods use AWS Fargate when launched](https://docs.aws.amazon.com/eks/latest/userguide/fargate-profile.html) / [Create a Node Pool for EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html)

</div>

<style>
.ms-fig { display: block; width: 100%; max-height: 20.5rem; margin-top: 0.25rem; color: var(--theme-text); }
.ms-fig .card { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.ms-fig .card.done { stroke: var(--theme-red); stroke-width: 2; }
.ms-fig .num { fill: var(--theme-red); font-size: 16px; font-weight: 700; dominant-baseline: central; }
.ms-fig .title { fill: var(--theme-navy); font-size: 13px; font-weight: 700; dominant-baseline: central; }
.ms-fig .area { fill: var(--theme-gray-700); font-size: 10px; font-weight: 700; dominant-baseline: central; }
.ms-fig .vm { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.2; }
.ms-fig .node { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.ms-fig .pod.base { fill: var(--theme-navy); }
.ms-fig .pod.app { fill: var(--theme-red); }
.ms-fig .pod.ds { fill: var(--theme-gray-500); }
.ms-fig .none { fill: var(--theme-gray-500); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.ms-fig .note { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.ms-fig .note.em { fill: var(--theme-red); font-weight: 700; }
.ms-fig .note.mono { font-family: monospace; font-size: 10px; }
.ms-fig .lg { fill: var(--theme-gray-700); font-size: 10px; dominant-baseline: central; }
.ms-fig .step-arrow { fill: none; stroke: var(--theme-gray-500); stroke-width: 2; }
.ms-fig .back { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.2; }
.ms-fig .back-t { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ms-fig .slidev-vclick-target:not(.slidev-vclick-hidden) .pop,
.ms-fig .slidev-vclick-target:not(.slidev-vclick-hidden).pop { transform-box: fill-box; transform-origin: center; animation: ms-pop 0.5s var(--theme-ease-out, ease-out) 0.2s both; }
@keyframes ms-pop { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }
.slidev-layout .ms-cap { margin: 0.25rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

<!--
移行の手順の全体です。クラスターは作り直さず、Pod の注釈で 1 つずつ移します。

1 つ目は、Auto Mode を有効にすることです。クラスターの IAM ロールに、EC2 や EBS、ALB を作る権限を足します。この時点では、Pod は全部 Fargate のままです。

[click] 2 つ目は、Node の用意です。組み込みの NodePool は設定を変えられないので、NodeClass と NodePool を自分で apply します。試しの Pod で Node を立てて、ログと監視の DaemonSet が動くかを見ます。

[click] 3 つ目で、注釈を付けて 1 つずつ移します。先に consolidation を止めておきます。止めないと、移したばかりの Pod が追い出されるためです。dev では、ここで約 86 秒止まりました。そのあと、ALB の DNS を切り替え、注釈を付けて同期します。

[click] 4 つ目は、Fargate の片付けです。プロファイルは最後まで残します。1〜2 営業日見てから消します。

戻すときは、注釈を外して同期します。プロファイルを消したあとでも、作り直して restart すれば戻せました。
-->

