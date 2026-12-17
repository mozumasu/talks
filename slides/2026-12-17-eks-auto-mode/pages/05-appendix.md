---
layout: section
appendix: true
toc: Appendix
---

# Appendix

---
layout: section
title: Appendix 1
toc: Data Plane の選択肢
tocLevel: 2
---

# Data Plane の選択肢

---
title: Kubernetes が調整するのは Pod の数
routeAlias: pod-scale
---

Kubernetes の本体が増やすのは *Pod* まで。*Node (マシン) は増やさない*

<svg class="scale" viewBox="0 0 900 300" role="img" aria-label="Kubernetes の本体では、Deployment が決めた数の Pod を保ち、HPA が負荷に合わせて Pod の数を変え、kube-scheduler が今ある Node から Pod の置き場所を選ぶ。入らない Pod は Pending のまま残る。Node の数を変える仕組みは本体にはなく、Karpenter や Cluster Autoscaler、Fargate、Auto Mode のような追加の部品がマシンを作り、そのマシンが Node としてクラスターに参加する">
  <defs>
    <marker id="scale-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" class="arrow-head" />
    </marker>
  </defs>
  <!-- Kubernetes の本体 -->
  <rect class="k8s" x="6" y="6" width="560" height="288" rx="12" />
  <text class="area-title" x="286" y="32">Kubernetes の本体</text>
  <rect class="kcm" x="16" y="42" width="200" height="158" rx="10" />
  <text class="kcm-t" x="116" y="190">kube-controller-manager の中</text>
  <rect class="ctl" x="26" y="50" width="180" height="58" rx="8" />
  <text class="ctl-title" x="116" y="68">Deployment</text>
  <text class="ctl-note" x="116" y="90">決めた数の Pod を保つ</text>
  <line class="flow" x1="216" y1="79" x2="236" y2="104" marker-end="url(#scale-arrow)" />
  <rect class="pod" x="240" y="90" width="52" height="40" rx="6" />
  <rect class="pod" x="300" y="90" width="52" height="40" rx="6" />
  <rect class="pod" x="360" y="90" width="52" height="40" rx="6" />
  <!-- 1. HPA が負荷に合わせて Pod を増やす -->
  <g v-click="1">
  <rect class="ctl" x="26" y="116" width="180" height="58" rx="8" />
  <text class="ctl-title" x="116" y="134">HPA <tspan class="abbr">(Horizontal Pod Autoscaler)</tspan></text>
  <text class="ctl-note" x="116" y="156">負荷で Pod の数を変える</text>
  <line class="flow" x1="216" y1="145" x2="236" y2="124" marker-end="url(#scale-arrow)" />
  <rect class="pod is-added" x="420" y="90" width="52" height="40" rx="6" />
  <text class="pod-count" x="356" y="148">Pod の数は増やせる</text>
  </g>
  <!-- 2. kube-scheduler は今ある Node から置き場所を選ぶだけ -->
  <g v-click="2">
  <rect class="ctl" x="26" y="206" width="180" height="56" rx="8" />
  <text class="ctl-title" x="116" y="224">kube-scheduler</text>
  <text class="ctl-note" x="116" y="246">今ある Node から選ぶ</text>
  <line class="flow" x1="206" y1="233" x2="236" y2="233" marker-end="url(#scale-arrow)" />
  <rect class="node" x="240" y="204" width="140" height="58" rx="8" />
  <text class="ctl-title" x="310" y="233">Node 1</text>
  <rect class="node" x="390" y="204" width="140" height="58" rx="8" />
  <text class="ctl-title" x="460" y="233">Node 2</text>
  <text class="no" x="386" y="282">Node の数は変えない → 入らない Pod は Pending のまま</text>
  </g>
  <!-- 3. Node を増やすのは、本体にない追加の部品 -->
  <g v-click="3">
  <rect class="outside" x="594" y="6" width="300" height="288" rx="12" />
  <text class="area-title red" x="744" y="32">本体にない追加の部品</text>
  <text class="out-note" x="744" y="58">マシンの作り方はインフラごとに</text>
  <text class="out-note" x="744" y="78">違うので、本体には入っていない</text>
  <rect class="tool" x="614" y="96" width="260" height="34" rx="17" />
  <text class="tool-t" x="744" y="113">Karpenter / Cluster Autoscaler</text>
  <rect class="tool" x="614" y="138" width="125" height="34" rx="17" />
  <text class="tool-t" x="676" y="155">Fargate</text>
  <rect class="tool" x="749" y="138" width="125" height="34" rx="17" />
  <text class="tool-t" x="811" y="155">Auto Mode</text>
  <line class="flow red" x1="744" y1="176" x2="744" y2="200" marker-end="url(#scale-arrow)" />
  <rect class="node new" x="700" y="204" width="160" height="58" rx="8" />
  <text class="ctl-title red" x="780" y="225">マシンを作る</text>
  <text class="ctl-note" x="780" y="247">(EC2、VM など)</text>
  <!-- 作ったマシンは Node としてクラスター (Data Plane) に参加し、そこからは本体が使う -->
  <line class="flow red" x1="700" y1="233" x2="534" y2="233" marker-end="url(#scale-arrow)" />
  <text class="join" x="647" y="224">Node として参加</text>
  </g>
</svg>

<small><Link to="namespace-deployment">namespace と Deployment →</Link></small>

<style>
.scale { display: block; width: 100%; max-height: 21rem; margin-top: 0.5rem; color: var(--theme-text); }
.scale .k8s { fill: none; stroke: currentColor; stroke-width: 2; }
.scale .outside { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.scale .area-title { fill: currentColor; font-size: 17px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.scale .area-title.red { fill: var(--theme-red); }
.scale .ctl { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.scale .ctl-title { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.scale .ctl-title.red { fill: var(--theme-red); }
.scale .ctl-note { fill: var(--theme-gray-700); font-size: 12px; text-anchor: middle; dominant-baseline: central; }
.scale .abbr { fill: var(--theme-muted); font-size: 9px; font-weight: 400; }
/* Deployment と HPA を動かすコントローラーは、どちらも kube-controller-manager の中にある */
.scale .kcm { fill: none; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.scale .kcm-t { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.scale .pod { fill: var(--theme-red); }
/* HPA が足した Pod は、ほかの Pod の横にポンと出す */
.scale .slidev-vclick-target:not(.slidev-vclick-hidden) .pod.is-added { transform-box: fill-box; transform-origin: center; animation: scale-pop 0.5s var(--theme-ease-out, ease-out) 0.2s both; }
@keyframes scale-pop { from { opacity: 0; transform: scale(0.3); } to { opacity: 1; transform: scale(1); } }
.scale .pod-count { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.scale .node { fill: #fff; stroke: currentColor; stroke-width: 1.5; }
.scale .node.new { stroke: var(--theme-red); stroke-width: 2; }
.scale .no { fill: var(--theme-gray-700); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.scale .join { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; }
.scale .out-note { fill: var(--theme-gray-700); font-size: 12px; text-anchor: middle; dominant-baseline: central; }
.scale .tool { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; }
.scale .tool-t { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.scale .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.scale .flow.red { stroke: var(--theme-red); }
.scale .arrow-head { fill: var(--theme-gray-500); }
</style>

---
title: Fargate とは
# Appendix の用語集から戻ってくる
routeAlias: fargate
---

Pod 1 つごとに、*AWS が専用の VM* を用意してくれる

<K8sArch :step="13" eks fargate>
  <dl class="fa-notes">
    <div v-click="1">
      <dt>1 Pod = 1 Node</dt>
      <dd>OS の更新も台数の調整も AWS<br><small>EC2 の一覧に出ず、ログインもできない<br>Node ごとに置く DaemonSet は使えない<br><Link to="daemonset-vs-sidecar">DaemonSet とサイドカーの使い分け →</Link></small></dd>
    </div>
    <div v-click="2">
      <dt>できない</dt>
      <dd>EBS・GPU・特権コンテナ<br>Spot・Arm<br><small><Link to="fargate-terms">用語の解説 →</Link></small></dd>
    </div>
    <div v-click="3">
      <dt>料金</dt>
      <dd>Pod の vCPU・メモリで決まる</dd>
    </div>
  </dl>
  <small v-click="3" class="fa-ecs">Fargate は ECS でも使える (今日は EKS の話)<br><Link to="ecs-vs-eks">ECS ではなく EKS にした理由 →</Link></small>
</K8sArch>

<div class="refs">

参考: [Simplify compute management with AWS Fargate](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html) / [Understand Fargate Pod configuration details](https://docs.aws.amazon.com/eks/latest/userguide/fargate-pod-configuration.html)

</div>

<style>
.fa-notes > div + div { margin-top: 0.9rem; }
.fa-ecs { display: block; margin-top: 1.2rem; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
</style>

---
title: Fargate プロファイルとは
# Appendix の webhook と 2 つのスケジューラー から戻ってくる
routeAlias: fargate-profile
---

Pod の *namespace* が、プロファイルの条件 (selector) と合えば Fargate で動く

<div class="fp-files">
<div>

<p class="fp-file-label">Fargate プロファイル (Terraform)<span class="fp-store">EKS の API (AWS)</span></p>

```hcl {8}
resource "aws_eks_fargate_profile" "app_a" {
  cluster_name           = aws_eks_cluster.main.name
  fargate_profile_name   = "app-a"
  pod_execution_role_arn = aws_iam_role.fargate_pod.arn
  subnet_ids             = var.private_subnet_ids

  selector {
    namespace = "app-a"
    # labels = { env = "stg" } のように、ラベルも足せる
  }
}
```

<!-- 1 クリック目で、条件に合わない Pod を出す -->
<svg class="fp" viewBox="0 0 462 126" role="img" aria-label="Pod が作られるとき、Fargate プロファイルの条件と照らし合わせる。namespace が app-a の Pod は条件に合うので Fargate で動く。namespace が batch の Pod は合わないので Pending のまま残る。EC2 の Node があれば、そちらで動く">
  <defs>
    <marker id="fp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
    </marker>
  </defs>
  <rect class="pod" x="1" y="6" width="112" height="48" rx="6" />
  <text class="pod-label" x="57" y="21">Pod</text>
  <text class="mono" x="57" y="40">app-a</text>
  <path class="arrow" d="M113,30 L147,30" marker-end="url(#fp-arrow)" />
  <rect class="profile" x="149" y="6" width="142" height="48" rx="6" />
  <text class="profile-title" x="220" y="21">プロファイルの条件</text>
  <text class="mono" x="220" y="40">app-a</text>
  <path class="arrow" d="M291,30 L337,30" marker-end="url(#fp-arrow)" />
  <text class="arrow-label" x="312" y="18">合う</text>
  <rect class="fargate" x="339" y="6" width="120" height="48" rx="6" />
  <text class="pod-label" x="399" y="30">Fargate で動く</text>
  <g v-click="1">
    <rect class="pod is-miss" x="1" y="74" width="112" height="48" rx="6" />
    <text class="pod-label" x="57" y="89">Pod</text>
    <text class="mono" x="57" y="108">batch</text>
    <path class="arrow is-miss" d="M113,98 L337,98" marker-end="url(#fp-arrow)" />
    <text class="arrow-label is-miss" x="220" y="86">条件に合わない</text>
    <text class="arrow-sub" x="220" y="114">EC2 の Node があれば、そちらで動く</text>
    <rect class="pending" x="339" y="74" width="120" height="48" rx="6" />
    <text class="pending-label" x="399" y="98">Pending</text>
  </g>
</svg>

</div>
<div>

<p class="fp-file-label">Pod を作る Deployment (マニフェスト)<span class="fp-store">etcd</span></p>

```yaml {5}
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: app-a # プロファイルの条件と合う
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.27
```

<div class="fp-note">
<div v-click="2"><strong>条件は、作ったあとに変えられない</strong> (新しいプロファイルを作り、古いほうを消す)</div>
<div>だれが条件と照らし合わせるか: <Link to="scheduler-name">webhook と 2 つのスケジューラー →</Link></div>
</div>

</div>
</div>

<div class="refs">

参考: [aws_eks_fargate_profile (Terraform AWS Provider)](https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/eks_fargate_profile) / [Define which Pods use AWS Fargate when launched](https://docs.aws.amazon.com/eks/latest/userguide/fargate-profile.html)

</div>

<style>
.fp-files {
  --slidev-code-font-size: 0.6rem;
  --slidev-code-line-height: 1.45;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 1rem;
  margin-top: 0.5rem;
}

.fp-file-label {
  margin: 0 0 0.25rem;
  font-size: var(--theme-font-size-caption);
  font-weight: 700;
}

.fp-files pre {
  margin: 0;
}

/* 左下の、条件に合う Pod と合わない Pod の図 */
.fp { display: block; width: 100%; margin-top: 0.75rem; color: var(--theme-text); }
.fp text { text-anchor: middle; dominant-baseline: central; font-size: 12px; }
.fp .pod { fill: #fff; stroke: var(--theme-red); stroke-width: 2; }
.fp .pod.is-miss { stroke: var(--theme-gray-500); }
.fp .pod-label { fill: var(--theme-red); font-weight: 700; }
.fp .mono { fill: currentColor; font-family: var(--theme-font-mono, monospace); }
.fp .profile { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 2; }
.fp .profile-title { fill: var(--theme-navy); font-weight: 700; }
.fp .fargate { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.fp .pending { fill: var(--theme-gray-100); stroke: var(--theme-gray-500); }
.fp .pending-label { fill: var(--theme-gray-700); font-weight: 700; }
.fp .arrow { fill: none; stroke: currentColor; stroke-width: 1.5; }
.fp .arrow.is-miss { stroke: var(--theme-gray-500); }
.fp .arrow-label { fill: currentColor; font-weight: 700; }
.fp .arrow-label.is-miss { fill: var(--theme-gray-700); }
.fp .arrow-sub { fill: var(--theme-muted); font-size: 11px; }
.fp-note { margin-top: 0.5rem; line-height: 1.5; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
.fp-note strong { color: var(--theme-red); }

/* そのファイルの中身がどこに保存されるか */
.fp-store {
  margin-left: 0.5rem;
  padding: 0.05rem 0.4rem;
  border-radius: var(--theme-radius-sm);
  background: var(--theme-gray-100);
  color: var(--theme-gray-700);
  font-weight: 400;
}
</style>

---
title: Karpenter とは
---

足りない Node を足すのが Karpenter。置き場所がない Pod を見つけて、ちょうどいい EC2 を起動する

<svg class="kp" viewBox="0 0 900 210" role="img" aria-label="Karpenter が置き場所のない Pod を見つけ、Pod に合う EC2 を起動し、空いた Node を片付ける">
  <defs>
    <marker id="kp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="area" x="0" y="0" width="220" height="210" rx="12" />
  <text class="area-label" x="16" y="26">置き場所がない Pod</text>
  <rect class="box is-pending" x="40" y="60" width="140" height="50" rx="6" />
  <text class="box-label is-dark" x="110" y="85">Pod (Pending)</text>
  <rect class="box is-pending" x="40" y="125" width="140" height="50" rx="6" />
  <text class="box-label is-dark" x="110" y="150">Pod (Pending)</text>
  <path class="line" d="M222,105 H318" marker-end="url(#kp-arrow)" />
  <text class="line-label" x="270" y="95">見つける</text>
  <rect class="box" x="320" y="75" width="170" height="60" rx="8" />
  <text class="box-label" x="405" y="105">Karpenter</text>
  <path class="line is-strong" d="M490,95 L578,70" marker-end="url(#kp-arrow)" />
  <text class="line-label is-strong" x="522" y="58">選んで起動</text>
  <path class="line is-dashed" d="M490,118 L578,165" marker-end="url(#kp-arrow)" />
  <text class="line-label" x="520" y="165">片付ける</text>
  <rect class="node" x="580" y="20" width="300" height="100" rx="10" />
  <text class="node-label" x="596" y="42">EC2 (Pod に合うサイズ)</text>
  <rect class="box is-pod" x="600" y="55" width="125" height="48" rx="6" />
  <text class="box-label" x="662.5" y="79">Pod</text>
  <rect class="box is-pod" x="740" y="55" width="125" height="48" rx="6" />
  <text class="box-label" x="802.5" y="79">Pod</text>
  <rect class="node is-gone" x="580" y="140" width="300" height="55" rx="10" />
  <text class="sub-label" x="730" y="172">空いた Node は消す・まとめる</text>
</svg>

<div class="kp-notes">
  <div v-click>
    <dt>ちょうどいい</dt>
    <dd>Pod に合う EC2 を直接起動する</dd>
    <dd>
      <svg class="kp-mini" viewBox="0 0 250 52" role="img" aria-label="Karpenter は Node グループを介さず、EC2 を直接起動する">
        <rect class="kp-mini-k" x="1" y="4" width="74" height="26" rx="5" />
        <text class="kp-mini-t" x="38" y="17">Karpenter</text>
        <path class="kp-mini-go" d="M77,17 H186" />
        <path class="kp-mini-head" d="M184,12 L192,17 L184,22 z" />
        <text class="kp-mini-label" x="131" y="9">直接</text>
        <rect class="kp-mini-ec2" x="195" y="4" width="54" height="26" rx="5" />
        <text class="kp-mini-t is-red" x="222" y="17">EC2</text>
        <rect class="kp-mini-ng" x="86" y="27" width="90" height="22" rx="4" />
        <text class="kp-mini-t is-gray" x="131" y="38">Node グループ</text>
      </svg>
    </dd>
    <dd><small>Node グループを介さない</small></dd>
  </div>
  <div v-click>
    <dt>設定</dt>
    <dd>
      <svg class="kp-mini" viewBox="0 0 250 46" role="img" aria-label="EC2 の条件は NodePool に、AMI やサブネットは EC2NodeClass に書く">
        <rect class="kp-mini-k" x="1" y="1" width="112" height="44" rx="5" />
        <text class="kp-mini-t" x="57" y="15">NodePool</text>
        <text class="kp-mini-sub" x="57" y="32">EC2 の条件</text>
        <rect class="kp-mini-class" x="124" y="1" width="125" height="44" rx="5" />
        <text class="kp-mini-t is-indigo" x="186.5" y="15">EC2NodeClass</text>
        <text class="kp-mini-sub is-dark" x="186.5" y="32">AMI・サブネット</text>
      </svg>
    </dd>
    <dd><small>NodeClass の AWS 版が EC2NodeClass</small></dd>
  </div>
</div>

<div class="refs">

参考: [Karpenter](https://karpenter.sh/docs/) / [Automate cluster infrastructure with EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/automode.html)

</div>

<style>
.kp {
  display: block;
  width: 100%;
  margin-top: 0.5rem;
  color: var(--theme-text);
}

.kp .area {
  fill: var(--theme-gray-50);
}

.kp .area-label {
  fill: var(--theme-muted);
  font-size: 15px;
  font-weight: 700;
}

.kp .box {
  fill: var(--theme-indigo);
}

.kp .box.is-pod {
  fill: var(--theme-red);
}

/* まだ置き場所が決まっていない Pod は、赤の点線の枠だけで描く */
.kp .box.is-pending {
  fill: #fff;
  stroke: var(--theme-red);
  stroke-width: 2;
  stroke-dasharray: 6 4;
}

.kp .box-label {
  fill: #fff;
  font-size: 16px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}

.kp .box-label.is-dark {
  fill: var(--theme-red);
  font-size: 14px;
}

.kp .node {
  fill: #fff;
  stroke: currentColor;
  stroke-width: 2;
}

.kp .node.is-gone {
  fill: var(--theme-gray-50);
  stroke: var(--theme-gray-500);
  stroke-dasharray: 6 4;
}

.kp .node-label {
  fill: currentColor;
  font-size: 14px;
  font-weight: 700;
}

.kp .sub-label {
  fill: var(--theme-muted);
  font-size: 14px;
  text-anchor: middle;
}

.kp .line {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}

.kp .line.is-strong {
  stroke: var(--theme-red);
  stroke-width: 3;
}

.kp .line.is-dashed {
  stroke: var(--theme-gray-500);
  stroke-dasharray: 6 4;
}

.kp .line-label {
  fill: currentColor;
  font-size: 13px;
  text-anchor: middle;
}

.kp .line-label.is-strong {
  fill: var(--theme-red);
  font-weight: 700;
}

.kp-notes {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 1rem;
  font-size: var(--theme-font-size-body);
}

.kp-notes dt {
  color: var(--theme-red);
  font-weight: 700;
}

.kp-notes dd {
  margin: 0;
}

.kp-notes small {
  display: block;
  margin-top: 0.25rem;
  color: var(--theme-muted);
  font-size: var(--theme-font-size-caption);
}

.kp-notes .kp-mini {
  display: block;
  width: 100%;
  max-width: 15.5rem;
  margin-top: 0.3rem;
}

.kp-notes rect.kp-mini-k {
  fill: var(--theme-indigo);
}

.kp-notes rect.kp-mini-ec2 {
  fill: #fff;
  stroke: var(--theme-red);
  stroke-width: 2;
}

/* 通らない Node グループは、グレーの点線で脇に置く */
.kp-notes rect.kp-mini-ng {
  fill: #fff;
  stroke: var(--theme-gray-500);
  stroke-width: 1.5;
  stroke-dasharray: 4 3;
}

.kp-notes rect.kp-mini-class {
  fill: #fff;
  stroke: var(--theme-indigo);
  stroke-width: 2;
}

.kp-notes .kp-mini-go {
  fill: none;
  stroke: var(--theme-red);
  stroke-width: 2.5;
}

.kp-notes .kp-mini-head {
  fill: var(--theme-red);
}

.kp-notes .kp-mini-t {
  fill: #fff;
  font-size: 12px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}

.kp-notes .kp-mini-t.is-red {
  fill: var(--theme-red);
}

.kp-notes .kp-mini-t.is-indigo {
  fill: var(--theme-indigo);
}

.kp-notes .kp-mini-t.is-gray {
  fill: var(--theme-gray-500);
  font-size: 10px;
  font-weight: 400;
}

.kp-notes .kp-mini-label {
  fill: var(--theme-red);
  font-size: 11px;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}

.kp-notes .kp-mini-sub {
  fill: #fff;
  font-size: 11px;
  text-anchor: middle;
  dominant-baseline: central;
}

.kp-notes .kp-mini-sub.is-dark {
  fill: var(--theme-text);
}
</style>

---
title: EKS Auto Mode とは
# Appendix の Ingress と LB Controller と ALB から戻ってくる
routeAlias: automode
---

*Karpenter が最初から入っていて*、Node と標準のアドオンも AWS が管理する

<K8sArch :step="13" eks automode karpenter-hl>
  <dl class="am-notes">
    <div v-click>
      <dt>Node <span class="am-dt-sub">中身は EC2・Bottlerocket ベース</span></dt>
      <dd class="am-chips">
        <span class="am-chip is-aws">作成</span><span class="am-chip is-aws">更新</span><span class="am-chip is-aws">台数の調整</span><span class="am-by">を AWS がやる</span>
      </dd>
      <dd>
        <svg class="am-life" viewBox="0 0 230 30" role="img" aria-label="Node は最長 21 日で新しい Node に入れ替わる">
          <rect class="am-life-node is-old" x="1" y="5" width="56" height="22" rx="4" />
          <text class="am-life-t is-old" x="29" y="16">Node</text>
          <path class="am-life-line" d="M60,16 H140" />
          <path class="am-life-head" d="M138,11 L146,16 L138,21 z" />
          <text class="am-life-label" x="100" y="7">最長 21 日</text>
          <rect class="am-life-node" x="149" y="5" width="80" height="22" rx="4" />
          <text class="am-life-t" x="189" y="16">新しい Node</text>
        </svg>
      </dd>
    </div>
    <div v-click>
      <dt>標準のアドオン <span class="am-dt-sub">最初から動く</span></dt>
      <dd class="am-addons">
        <span class="am-role">Pod のネットワーク</span><span class="am-comp">VPC CNI</span>
        <span class="am-role">名前解決</span><span class="am-comp">CoreDNS</span>
        <span class="am-role">Node の起動</span><span class="am-comp">Karpenter</span>
        <span class="am-role">EBS の作成</span><span class="am-comp">EBS CSI ドライバー</span>
        <span class="am-role">ALB の作成</span><span class="am-comp"><Link to="lb-controller">Load Balancer Controller</Link> <span class="am-etc">など</span></span>
      </dd>
    </div>
    <div v-click>
      <dt>自分が扱うもの</dt>
      <dd class="am-chips">
        <span class="am-chip is-self">Pod</span><span class="am-chip is-self">マニフェスト</span>
      </dd>
      <dd><small>EC2 の条件は NodePool で変えられる</small></dd>
    </div>
  </dl>
</K8sArch>

<div class="refs">

参考: [Automate cluster infrastructure with EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/automode.html) / <Link to="std-addons">標準のアドオンとは</Link>

</div>

<style>
.am-notes > div + div { margin-top: 0.6rem; }
.am-notes dd { margin: 0; }
.am-notes .am-dt-sub { margin-left: 0.3rem; color: var(--theme-muted); font-size: 0.75rem; font-weight: 400; }
.am-notes .am-chips { display: flex; flex-wrap: wrap; gap: 0.2rem; align-items: center; margin-top: 0.2rem; }
.am-notes .am-chip { padding: 0 0.35rem; border-radius: 0.25rem; font-size: 0.75rem; }
/* AWS が管理するものは、全体像の図と同じくグレーで塗る */
.am-notes .am-chip.is-aws { background: var(--theme-gray-100); color: var(--theme-navy); font-weight: 700; }
.am-notes .am-chip.is-self { background: var(--theme-red); color: #fff; font-weight: 700; }
.am-notes .am-by { font-size: 0.75rem; }
.am-notes .am-life { display: block; width: 100%; max-width: 14.5rem; margin-top: 0.3rem; }
.am-notes rect.am-life-node { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.am-notes rect.am-life-node.is-old { fill: var(--theme-gray-100); stroke: none; }
.am-notes .am-life-t { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.am-notes .am-life-t.is-old { fill: var(--theme-gray-500); }
.am-notes .am-life-line { fill: none; stroke: var(--theme-gray-700); stroke-width: 1.5; }
.am-notes .am-life-head { fill: var(--theme-gray-700); }
.am-notes .am-life-label { fill: var(--theme-red); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.am-notes .am-addons { display: grid; grid-template-columns: auto 1fr; gap: 0 0.5rem; align-items: baseline; margin-top: 0.2rem; font-size: 0.75rem; }
.am-notes .am-role { color: var(--theme-muted); }
.am-notes .am-comp { color: var(--theme-navy); font-weight: 700; }
.am-notes .am-etc { color: var(--theme-muted); font-weight: 400; }
</style>

---
title: バージョンアップはどう変わる?
# Appendix の標準のアドオンから戻ってくる
routeAlias: version-up
---

Auto Mode では、*Control Plane を上げたあとの作業*がなくなる

<svg class="up-fig" :class="{ 'is-c2': $clicks >= 1, 'is-c3': $clicks >= 2 }" viewBox="0 0 760 266" role="img" aria-label="バージョンアップの作業を ① Control Plane、② Data Plane、③ 標準のアドオン、④ 自分で入れたアドオン の順に並べ、Fargate と Auto Mode で比べる。はじめは両方とも全部自分でやる。クリックすると Auto Mode の ② に線が引かれて AWS が Node を順に入れ替える作業に変わり、次のクリックで ③ も AWS が上げる作業に変わる。① と ④ はどちらも自分で上げる">
  <!-- 列の見出し (作業の順番) -->
  <text class="col-t" x="187" y="20">① Control Plane</text>
  <text class="col-sub" x="187" y="38">API サーバーなど</text>
  <text class="col-t" x="349" y="20">② Data Plane</text>
  <text class="col-sub" x="349" y="38">Pod が動く場所</text>
  <text class="col-t" x="511" y="20">③ 標準のアドオン</text>
  <text class="col-sub" x="511" y="38">CoreDNS など</text>
  <text class="col-t" x="673" y="20">④ 自分で入れたアドオン</text>
  <text class="col-sub" x="673" y="36">LB Controller・</text>
  <text class="col-sub" x="673" y="50">External Secrets など</text>
  <line class="head-rule" x1="112" y1="58" x2="748" y2="58" />

  <!-- Fargate (移行前): 全部自分でやる -->
  <text class="row-t" x="0" y="94">Fargate</text>
  <text class="row-sub" x="0" y="112">移行前</text>
  <rect class="cell-self" x="112" y="70" width="150" height="56" rx="6" />
  <text class="cell-t" x="187" y="98">自分で上げる</text>
  <rect class="cell-self" x="274" y="70" width="150" height="56" rx="6" />
  <text class="cell-t" x="349" y="89">全部の Pod を</text>
  <text class="cell-t" x="349" y="107">自分で作り直す</text>
  <rect class="cell-self" x="436" y="70" width="150" height="56" rx="6" />
  <text class="cell-t" x="511" y="89">互換を確かめて</text>
  <text class="cell-t" x="511" y="107">自分で上げる</text>
  <rect class="cell-self" x="598" y="70" width="150" height="56" rx="6" />
  <text class="cell-t" x="673" y="98">自分で上げる</text>
  <path class="step-arrow" d="M265,92 L271,98 L265,104 z" />
  <path class="step-arrow" d="M427,92 L433,98 L427,104 z" />
  <path class="step-arrow" d="M589,92 L595,98 L589,104 z" />
  <text class="note" x="349" y="144">Pod は起動したときの kubelet のバージョンのまま動く</text>
  <text class="note" x="349" y="160">新しくするには作り直すしかない</text>

  <!-- Auto Mode: ② と ③ がクリックで AWS の作業に変わる -->
  <text class="row-t is-am" x="0" y="208">Auto Mode</text>
  <rect class="cell-self" x="112" y="176" width="150" height="56" rx="6" />
  <text class="cell-t" x="187" y="204">自分で上げる</text>
  <g class="swap s2">
    <g class="on-self">
      <rect class="cell-self" x="274" y="176" width="150" height="56" rx="6" />
      <text class="cell-t" x="349" y="195">全部の Pod を</text>
      <text class="cell-t" x="349" y="213">自分で作り直す</text>
      <line class="strike" x1="301" y1="195" x2="397" y2="195" />
      <line class="strike" x1="301" y1="213" x2="397" y2="213" />
    </g>
    <g class="on-aws">
      <rect class="cell-aws" x="274" y="176" width="150" height="56" rx="6" />
      <text class="cell-t-aws" x="349" y="195">AWS が Node を</text>
      <text class="cell-t-aws" x="349" y="213">順に入れ替える</text>
    </g>
  </g>
  <g class="swap s3">
    <g class="on-self">
      <rect class="cell-self" x="436" y="176" width="150" height="56" rx="6" />
      <text class="cell-t" x="511" y="195">互換を確かめて</text>
      <text class="cell-t" x="511" y="213">自分で上げる</text>
      <line class="strike" x1="463" y1="195" x2="559" y2="195" />
      <line class="strike" x1="463" y1="213" x2="559" y2="213" />
    </g>
    <g class="on-aws">
      <rect class="cell-aws" x="436" y="176" width="150" height="56" rx="6" />
      <text class="cell-t-aws" x="511" y="204">AWS が上げる</text>
    </g>
  </g>
  <rect class="cell-self" x="598" y="176" width="150" height="56" rx="6" />
  <text class="cell-t" x="673" y="204">自分で上げる</text>
  <path class="step-arrow" d="M265,198 L271,204 L265,210 z" />
  <path class="step-arrow" d="M427,198 L433,204 L427,210 z" />
  <path class="step-arrow" d="M589,198 L595,204 L589,210 z" />

  <g v-click="2">
    <path class="bracket" d="M274,240 L274,246 L586,246 L586,240" />
    <text class="bracket-t" x="430" y="262">違うのは ② と ③ だけ</text>
  </g>

  <!-- 凡例 -->
  <rect class="chip-self" x="0" y="242" width="76" height="20" rx="10" />
  <text class="chip-self-t" x="38" y="252">自分でやる</text>
  <rect class="chip-aws" x="84" y="242" width="80" height="20" rx="10" />
  <text class="chip-aws-t" x="124" y="252">AWS がやる</text>
</svg>

<div class="up-notes">
  <small>LB Controller は、Auto Mode の組み込みの LB に移せば ③ になる。ただし、今ある ALB はそのまま引き継げない <Link to="lb-controller">なぜ? →</Link></small>
  <small>Argo CD は EKS Capability なので、AWS が上げる (④ に入らない) <Link to="eks-capability">EKS Capability とは →</Link></small>
  <small><Link to="std-addons">標準のアドオンとは →</Link></small>
</div>

<Link to="how-solved" class="back-link">← 本編に戻る</Link>

<div class="refs">

参考: [Understand the Kubernetes version lifecycle on EKS](https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html) / [Automate cluster infrastructure with EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/automode.html)

</div>

<style>
.up-fig { display: block; width: 100%; max-height: 18rem; margin-top: 0.5rem; color: var(--theme-text); }
.up-fig .col-t { fill: currentColor; font-size: 13px; font-weight: 700; text-anchor: middle; }
.up-fig .col-sub { fill: var(--theme-muted); font-size: 11px; text-anchor: middle; }
.up-fig line.head-rule { stroke: var(--theme-gray-300); stroke-width: 2; }
.up-fig .row-t { fill: currentColor; font-size: 15px; font-weight: 700; }
.up-fig .row-t.is-am { fill: var(--theme-red); }
.up-fig .row-sub { fill: var(--theme-muted); font-size: 11px; }
/* 自分でやる作業は濃い紺、AWS がやる作業は赤の点線にして、手の離れる所を見比べる */
.up-fig rect.cell-self { fill: var(--theme-navy); }
.up-fig .cell-t { fill: #fff; font-size: 12.5px; text-anchor: middle; dominant-baseline: central; }
.up-fig rect.cell-aws { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; stroke-dasharray: 6 4; }
.up-fig .cell-t-aws { fill: var(--theme-red); font-size: 12.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.up-fig .step-arrow { fill: var(--theme-gray-500); }
.up-fig .note { fill: var(--theme-muted); font-size: 11px; text-anchor: middle; }
.up-fig .bracket { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.up-fig .bracket-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; text-anchor: middle; }
.up-fig rect.chip-self { fill: var(--theme-navy); }
.up-fig .chip-self-t { fill: #fff; font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.up-fig rect.chip-aws { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-dasharray: 4 3; }
.up-fig .chip-aws-t { fill: var(--theme-red); font-size: 11px; text-anchor: middle; dominant-baseline: central; }

/* クリックで、自分の作業に線を引いてから消し、AWS の作業に入れ替える */
.up-fig line.strike {
  stroke: var(--theme-red);
  stroke-width: 3;
  stroke-dasharray: 96;
  stroke-dashoffset: 96;
  transition: stroke-dashoffset 0.4s var(--theme-ease-out, ease-out);
}
.up-fig .on-self { opacity: 1; transition: opacity 0.4s var(--theme-ease-out, ease-out) 0.6s; }
.up-fig .on-aws { opacity: 0; transition: opacity 0.4s var(--theme-ease-out, ease-out) 0.8s; }
.up-fig.is-c2 .s2 line.strike,
.up-fig.is-c3 .s3 line.strike { stroke-dashoffset: 0; }
.up-fig.is-c2 .s2 .on-self,
.up-fig.is-c3 .s3 .on-self { opacity: 0; }
.up-fig.is-c2 .s2 .on-aws,
.up-fig.is-c3 .s3 .on-aws { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .up-fig line.strike,
  .up-fig .on-self,
  .up-fig .on-aws { transition: none; }
}

.up-notes small {
  display: block;
  color: var(--theme-muted);
  font-size: var(--theme-font-size-caption);
  line-height: 1.6;
}
</style>

---
layout: section
title: Appendix 2
toc: Kubernetes の基本
tocLevel: 2
---

# Kubernetes の基本

---
title: ワークロードの種類
# Fargate でできないことの用語 の DaemonSet の行からリンクする
routeAlias: workloads
---

*ワークロード*は Kubernetes で動くアプリ。Pod は 1 個ずつ作らず、*ワークロードリソース*に作らせる

<svg class="wl-fig" viewBox="0 0 760 270" role="img" aria-label="ワークロードの種類を 4 つ並べる。Deployment は ReplicaSet を作り、ReplicaSet が決めた数の Pod を作って、空いている Node に置く。DaemonSet は Node 1 台に 1 個ずつ Pod を置き、Node が増えると Pod も増える。Fargate では使えない。StatefulSet は db-0、db-1 のように名前と専用の保存先が決まった Pod を置く。Job は処理が終わると Pod が止まり、CronJob は決まった時刻ごとに Job を作る">
  <defs>
    <marker id="wl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path class="arrow-head" d="M0,0 L10,5 L0,10 z" />
    </marker>
  </defs>

  <!-- Deployment -->
  <rect class="panel" x="8" y="8" width="176" height="254" rx="10" />
  <text class="kind" x="20" y="30">Deployment</text>
  <text class="desc" x="20" y="50">決めた数の Pod を保つ</text>
  <text class="ex" x="20" y="68">例: web</text>
  <rect class="chip" x="20" y="80" width="68" height="20" rx="10" />
  <text class="chip-t" x="54" y="90">Deployment</text>
  <line class="flow" x1="88" y1="90" x2="100" y2="90" marker-end="url(#wl-arrow)" />
  <rect class="chip" x="102" y="80" width="70" height="20" rx="10" />
  <text class="chip-t" x="137" y="90">ReplicaSet</text>
  <rect class="node" x="20" y="112" width="72" height="84" rx="6" />
  <text class="node-t" x="56" y="124">Node</text>
  <rect class="node" x="100" y="112" width="72" height="84" rx="6" />
  <text class="node-t" x="136" y="124">Node</text>
  <rect class="pod" x="30" y="138" width="52" height="20" rx="4" />
  <text class="pod-t" x="56" y="148">web</text>
  <rect class="pod" x="30" y="164" width="52" height="20" rx="4" />
  <text class="pod-t" x="56" y="174">web</text>
  <rect class="pod" x="110" y="138" width="52" height="20" rx="4" />
  <text class="pod-t" x="136" y="148">web</text>
  <text class="foot" x="96" y="220">replicas: 3 なら 3 個作り、</text>
  <text class="foot" x="96" y="240">空いている Node に置く</text>

  <!-- DaemonSet -->
  <rect class="panel" x="200" y="8" width="176" height="254" rx="10" />
  <text class="kind" x="212" y="30">DaemonSet</text>
  <text class="desc" x="212" y="50">各 Node に 1 個ずつ置く</text>
  <text class="ex" x="212" y="68">例: log-agent</text>
  <rect class="node" x="210" y="112" width="48" height="84" rx="6" />
  <text class="node-t" x="234" y="124">Node</text>
  <rect class="node" x="264" y="112" width="48" height="84" rx="6" />
  <text class="node-t" x="288" y="124">Node</text>
  <rect class="node new" x="318" y="112" width="48" height="84" rx="6" />
  <text class="node-t red" x="342" y="124">増えた</text>
  <rect class="pod" x="216" y="150" width="36" height="20" rx="4" />
  <text class="pod-t" x="234" y="160">log</text>
  <rect class="pod" x="270" y="150" width="36" height="20" rx="4" />
  <text class="pod-t" x="288" y="160">log</text>
  <rect class="pod" x="324" y="150" width="36" height="20" rx="4" />
  <text class="pod-t" x="342" y="160">log</text>
  <text class="foot" x="288" y="220">Node が増えると Pod も増える</text>
  <text class="foot red" x="288" y="240">Fargate では使えない</text>

  <!-- StatefulSet -->
  <rect class="panel" x="392" y="8" width="176" height="254" rx="10" />
  <text class="kind" x="404" y="30">StatefulSet</text>
  <text class="desc" x="404" y="50">名前と保存先を固定する</text>
  <text class="ex" x="404" y="68">例: db (データベース)</text>
  <rect class="pod" x="408" y="104" width="64" height="22" rx="4" />
  <text class="pod-t" x="440" y="115">db-0</text>
  <rect class="pod" x="488" y="104" width="64" height="22" rx="4" />
  <text class="pod-t" x="520" y="115">db-1</text>
  <line class="link" x1="440" y1="126" x2="440" y2="146" />
  <line class="link" x1="520" y1="126" x2="520" y2="146" />
  <path class="disk" d="M416,152 v28 a24,7 0 0 0 48,0 v-28" />
  <ellipse class="disk" cx="440" cy="152" rx="24" ry="7" />
  <path class="disk" d="M496,152 v28 a24,7 0 0 0 48,0 v-28" />
  <ellipse class="disk" cx="520" cy="152" rx="24" ry="7" />
  <text class="disk-t" x="440" y="174">専用</text>
  <text class="disk-t" x="520" y="174">専用</text>
  <text class="foot" x="480" y="220">作り直しても同じ名前と</text>
  <text class="foot" x="480" y="240">同じ保存先で戻ってくる</text>

  <!-- Job / CronJob -->
  <rect class="panel" x="584" y="8" width="168" height="254" rx="10" />
  <text class="kind" x="596" y="30">Job / CronJob</text>
  <text class="desc" x="596" y="50">終わる処理を動かす</text>
  <text class="ex" x="596" y="68">例: batch (集計)</text>
  <circle class="clock" cx="612" cy="124" r="15" />
  <line class="hand" x1="612" y1="124" x2="612" y2="114" />
  <line class="hand" x1="612" y1="124" x2="620" y2="128" />
  <text class="node-t" x="612" y="152">CronJob</text>
  <line class="flow" x1="630" y1="124" x2="653" y2="124" marker-end="url(#wl-arrow)" />
  <rect class="pod" x="655" y="114" width="84" height="20" rx="4" />
  <text class="pod-t" x="697" y="124">batch 実行中</text>
  <line class="flow" x1="697" y1="134" x2="697" y2="160" marker-end="url(#wl-arrow)" />
  <rect class="pod done" x="655" y="162" width="84" height="20" rx="4" />
  <text class="pod-t gray" x="697" y="172">完了して止まる</text>
  <text class="foot" x="668" y="220">Job は 1 回だけ</text>
  <text class="foot" x="668" y="240">CronJob は時刻ごとに Job</text>
</svg>

<small>HPA・Service・ConfigMap は Pod を作らないので、ワークロードリソースではない (<Link to="namespace-deployment">namespace と Deployment →</Link>)</small>

<Link to="fargate-terms" class="back-link">← Fargate でできないことの用語 に戻る</Link>

<div class="refs">

参考: [Workloads](https://kubernetes.io/docs/concepts/workloads/) / [Workload Management](https://kubernetes.io/docs/concepts/workloads/controllers/)

</div>

<style>
.wl-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.5rem; color: var(--theme-text); }
.wl-fig .panel { fill: var(--theme-gray-50); stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1; }
.wl-fig .kind { fill: var(--theme-red); font-size: 15px; font-weight: 700; dominant-baseline: central; }
.wl-fig .desc { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.wl-fig .ex { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.wl-fig .chip { fill: var(--theme-navy); }
.wl-fig .chip-t { fill: #fff; font-size: 9px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.wl-fig .node { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.2; }
.wl-fig .node.new { stroke: var(--theme-red); stroke-dasharray: 4 3; }
.wl-fig .node-t { fill: var(--theme-gray-700); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.wl-fig .node-t.red { fill: var(--theme-red); }
.wl-fig .pod { fill: var(--theme-red); }
.wl-fig .pod.done { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.2; stroke-dasharray: 3 2; }
.wl-fig .pod-t { fill: #fff; font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.wl-fig .pod-t.gray { fill: var(--theme-gray-700); }
.wl-fig .link { stroke: var(--theme-gray-500); stroke-width: 1.2; }
.wl-fig .disk { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.wl-fig .disk-t { fill: var(--theme-navy); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.wl-fig .clock { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; }
.wl-fig .hand { stroke: var(--theme-navy); stroke-width: 2; stroke-linecap: round; }
.wl-fig .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.wl-fig .arrow-head { fill: var(--theme-gray-500); }
.wl-fig .foot { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.wl-fig .foot.red { fill: var(--theme-red); font-weight: 700; }
</style>

---
title: namespace と Deployment
# Kubernetes が調整するのは Pod の数 からリンクする
routeAlias: namespace-deployment
---

namespace はクラスターの中の*区切り*。Deployment は *Pod の数を保つ*注文書

<svg class="nsd-fig" viewBox="0 0 760 282" role="img" aria-label="クラスターの中は namespace で区切られる。namespace api-dev には Deployment があり、ReplicaSet を通して Pod を 3 個に保つ。Pod が消えたら作り直す。namespace newrelic には DaemonSet があり、Node ごとに Pod を 1 個置く。Node、NodePool、NodeClass、Namespace 自体は namespace に入らず、クラスター全体で共有する。Pod は namespace に関係なく、どの Node にも載る。どれも etcd に保存される">
  <defs>
    <marker id="nsd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="arrow-head" d="M0,0 L10,5 L0,10 z" />
    </marker>
  </defs>
  <!-- クラスター -->
  <rect class="cluster" x="4" y="4" width="752" height="274" rx="12" />
  <text class="cluster-title" x="20" y="26">クラスター (どれも etcd に保存)</text>
  <!-- namespace: api-dev -->
  <rect class="ns" x="20" y="40" width="392" height="156" rx="10" />
  <text class="ns-title" x="34" y="60">namespace: api-dev</text>
  <rect class="ctl" x="34" y="84" width="112" height="56" rx="8" />
  <text class="ctl-title" x="90" y="104">Deployment</text>
  <text class="ctl-sub" x="90" y="124">Pod を 3 個</text>
  <line class="flow" x1="146" y1="112" x2="170" y2="112" marker-end="url(#nsd-arrow)" />
  <rect class="ctl sub" x="172" y="84" width="100" height="56" rx="8" />
  <text class="ctl-title" x="222" y="104">ReplicaSet</text>
  <text class="ctl-sub" x="222" y="124">数を数える</text>
  <line class="flow" x1="272" y1="104" x2="298" y2="84" marker-end="url(#nsd-arrow)" />
  <line class="flow" x1="272" y1="112" x2="298" y2="112" marker-end="url(#nsd-arrow)" />
  <line class="flow" x1="272" y1="120" x2="298" y2="140" marker-end="url(#nsd-arrow)" />
  <rect class="pod" x="300" y="72" width="96" height="24" rx="12" />
  <text class="pod-label" x="348" y="84">Pod</text>
  <rect class="pod" x="300" y="100" width="96" height="24" rx="12" />
  <text class="pod-label" x="348" y="112">Pod</text>
  <rect class="pod" x="300" y="128" width="96" height="24" rx="12" />
  <text class="pod-label" x="348" y="140">Pod</text>
  <text class="ns-note" x="216" y="178">Pod が消えたら、すぐ作り直して 3 個に戻す</text>
  <!-- namespace: newrelic -->
  <rect class="ns" x="428" y="40" width="312" height="156" rx="10" />
  <text class="ns-title" x="442" y="60">namespace: newrelic</text>
  <rect class="ctl" x="442" y="84" width="124" height="56" rx="8" />
  <text class="ctl-title" x="504" y="104">DaemonSet</text>
  <text class="ctl-sub" x="504" y="124">Node ごとに 1 個</text>
  <line class="flow" x1="566" y1="106" x2="602" y2="98" marker-end="url(#nsd-arrow)" />
  <line class="flow" x1="566" y1="118" x2="602" y2="126" marker-end="url(#nsd-arrow)" />
  <rect class="pod" x="604" y="86" width="120" height="24" rx="12" />
  <text class="pod-label" x="664" y="98">Pod (Node 1)</text>
  <rect class="pod" x="604" y="114" width="120" height="24" rx="12" />
  <text class="pod-label" x="664" y="126">Pod (Node 2)</text>
  <text class="ns-note" x="584" y="178">Node が増えれば Pod も増える</text>
  <!-- namespace に入らないもの -->
  <line class="divider" x1="20" y1="212" x2="740" y2="212" />
  <text class="global-title" x="20" y="236">namespace に入らない</text>
  <text class="global-sub" x="20" y="254">クラスター全体で共有</text>
  <rect class="chip" x="200" y="224" width="110" height="26" rx="13" />
  <text class="chip-label" x="255" y="237">Node</text>
  <rect class="chip" x="320" y="224" width="110" height="26" rx="13" />
  <text class="chip-label" x="375" y="237">NodePool</text>
  <rect class="chip" x="440" y="224" width="110" height="26" rx="13" />
  <text class="chip-label" x="495" y="237">NodeClass</text>
  <rect class="chip" x="560" y="224" width="140" height="26" rx="13" />
  <text class="chip-label" x="630" y="237">Namespace そのもの</text>
  <text class="global-foot" x="450" y="268">Pod は namespace に関係なく、どの Node にも載る</text>
</svg>

<small>マニフェストで namespace を省くと、<code>kubectl -n</code> か kubeconfig の namespace に入る (どちらもなければ <code>default</code>)</small>

<small><Link to="deployment-replicaset">Deployment と ReplicaSet →</Link></small>

<Link to="pod-scale" class="back-link">← Kubernetes が調整するのは Pod の数に戻る</Link>

<style>
.nsd-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.5rem; color: var(--theme-text); }
.nsd-fig .cluster { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; }
.nsd-fig .cluster-title { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; }
.nsd-fig .ns { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; stroke-dasharray: 6 4; }
.nsd-fig .ns-title { fill: var(--theme-navy); font-size: 12px; font-weight: 700; font-family: monospace; }
.nsd-fig .ns-note { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; }
.nsd-fig .ctl { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.nsd-fig .ctl.sub { stroke-width: 1.2; }
.nsd-fig .ctl-title { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.nsd-fig .ctl-sub { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.nsd-fig .pod { fill: #fff; stroke: var(--theme-red); stroke-width: 1.2; }
.nsd-fig .pod-label { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.nsd-fig .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.nsd-fig .arrow-head { fill: var(--theme-gray-500); }
.nsd-fig .divider { stroke: var(--theme-gray-500); stroke-width: 1; stroke-dasharray: 4 3; }
.nsd-fig .global-title { fill: var(--theme-navy); font-size: 12px; font-weight: 700; }
.nsd-fig .global-sub { fill: var(--theme-gray-700); font-size: 11px; }
.nsd-fig .global-foot { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; }
.nsd-fig .chip { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.2; }
.nsd-fig .chip-label { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
</style>

---
title: Deployment と ReplicaSet
# namespace と Deployment の続き
routeAlias: deployment-replicaset
---

Deployment は*版を管理*し、ReplicaSet は *1 つの版の Pod の数*を保つ

<svg class="drs-fig" viewBox="0 0 760 278" role="img" aria-label="Deployment の下に、版ごとの ReplicaSet がある。古い版の ReplicaSet v1 は数 0 で、戻すために残る。今の版の ReplicaSet v2 が Pod を 3 個保つ。Deployment コントローラーが ReplicaSet を操作し、ReplicaSet コントローラーが Pod を作ったり消したりする。どちらも kube-controller-manager の中にある。rollout restart では、v1 だけの状態から、v1 を減らし v2 を増やす途中を経て、v2 だけの状態になる">
  <defs>
    <marker id="drs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="arrow-head" d="M0,0 L10,5 L0,10 z" />
    </marker>
  </defs>
  <!-- 親子 -->
  <rect class="dep" x="20" y="52" width="140" height="58" rx="8" />
  <text class="box-title" x="90" y="72">Deployment</text>
  <text class="box-sub" x="90" y="92">版を管理する</text>
  <line class="flow" x1="160" y1="72" x2="206" y2="46" marker-end="url(#drs-arrow)" />
  <line class="flow" x1="160" y1="92" x2="206" y2="118" marker-end="url(#drs-arrow)" />
  <rect class="rs old" x="208" y="18" width="180" height="52" rx="8" />
  <text class="box-title old" x="298" y="36">ReplicaSet v1</text>
  <text class="box-sub" x="298" y="56">数 0。戻すために残す</text>
  <rect class="rs" x="208" y="92" width="180" height="52" rx="8" />
  <text class="box-title" x="298" y="110">ReplicaSet v2</text>
  <text class="box-sub" x="298" y="130">今の版の Pod を 3 個</text>
  <line class="flow" x1="388" y1="110" x2="414" y2="94" marker-end="url(#drs-arrow)" />
  <line class="flow" x1="388" y1="118" x2="414" y2="118" marker-end="url(#drs-arrow)" />
  <line class="flow" x1="388" y1="126" x2="414" y2="142" marker-end="url(#drs-arrow)" />
  <rect class="pod" x="416" y="84" width="76" height="20" rx="10" />
  <text class="pod-label" x="454" y="94">Pod</text>
  <rect class="pod" x="416" y="108" width="76" height="20" rx="10" />
  <text class="pod-label" x="454" y="118">Pod</text>
  <rect class="pod" x="416" y="132" width="76" height="20" rx="10" />
  <text class="pod-label" x="454" y="142">Pod</text>
  <!-- 動かす係 -->
  <rect class="kcm" x="520" y="18" width="220" height="134" rx="10" />
  <text class="kcm-title" x="630" y="38">kube-controller-manager</text>
  <text class="kcm-name" x="536" y="66">Deployment コントローラー</text>
  <text class="kcm-do" x="536" y="84">ReplicaSet を作る・数を変える</text>
  <text class="kcm-name" x="536" y="112">ReplicaSet コントローラー</text>
  <text class="kcm-do" x="536" y="130">Pod を作る・消す</text>
  <!-- rollout restart -->
  <text class="flow-title" x="20" y="168">rollout restart の流れ</text>
  <rect class="stage" x="20" y="176" width="220" height="96" rx="8" />
  <text class="stage-title" x="130" y="194">はじめ (v1 だけ)</text>
  <text class="row-label old" x="38" y="222">v1</text>
  <circle class="dot old" cx="82" cy="222" r="9" />
  <circle class="dot old" cx="108" cy="222" r="9" />
  <circle class="dot old" cx="134" cy="222" r="9" />
  <text class="row-count" x="180" y="222">3 個</text>
  <text class="row-label new" x="38" y="252">v2</text>
  <circle class="dot empty" cx="82" cy="252" r="9" />
  <circle class="dot empty" cx="108" cy="252" r="9" />
  <circle class="dot empty" cx="134" cy="252" r="9" />
  <text class="row-count" x="180" y="252">0 個</text>
  <rect class="stage" x="270" y="176" width="220" height="96" rx="8" />
  <text class="stage-title" x="380" y="194">途中 (両方が動く)</text>
  <text class="row-label old" x="288" y="222">v1</text>
  <circle class="dot old" cx="332" cy="222" r="9" />
  <circle class="dot old" cx="358" cy="222" r="9" />
  <circle class="dot empty" cx="384" cy="222" r="9" />
  <text class="row-count" x="430" y="222">2 個</text>
  <text class="row-label new" x="288" y="252">v2</text>
  <circle class="dot new" cx="332" cy="252" r="9" />
  <circle class="dot empty" cx="358" cy="252" r="9" />
  <circle class="dot empty" cx="384" cy="252" r="9" />
  <text class="row-count" x="430" y="252">1 個</text>
  <rect class="stage" x="520" y="176" width="220" height="96" rx="8" />
  <text class="stage-title" x="630" y="194">おわり (v2 だけ)</text>
  <text class="row-label old" x="538" y="222">v1</text>
  <circle class="dot empty" cx="582" cy="222" r="9" />
  <circle class="dot empty" cx="608" cy="222" r="9" />
  <circle class="dot empty" cx="634" cy="222" r="9" />
  <text class="row-count" x="680" y="222">0 個</text>
  <text class="row-label new" x="538" y="252">v2</text>
  <circle class="dot new" cx="582" cy="252" r="9" />
  <circle class="dot new" cx="608" cy="252" r="9" />
  <circle class="dot new" cx="634" cy="252" r="9" />
  <text class="row-count" x="680" y="252">3 個</text>
  <line class="flow" x1="242" y1="224" x2="266" y2="224" marker-end="url(#drs-arrow)" />
  <line class="flow" x1="492" y1="224" x2="516" y2="224" marker-end="url(#drs-arrow)" />
</svg>

<small>3 つとも etcd に保存。子の <code>ownerReferences</code> に親が書かれる。<code>rollout undo</code> は v1 の数を増やし直す / <Link to="yaml-deployment">YAML を図にする →</Link></small>

<Link to="namespace-deployment" class="back-link">← namespace と Deployment に戻る</Link>

<style>
.drs-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.5rem; color: var(--theme-text); }
.drs-fig .dep { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.drs-fig .rs { fill: #fff; stroke: var(--theme-red); stroke-width: 2; }
.drs-fig .rs.old { stroke: var(--theme-gray-500); stroke-dasharray: 5 4; }
.drs-fig .box-title { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.drs-fig .box-title.old { fill: var(--theme-gray-500); }
.drs-fig .box-sub { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.drs-fig .pod { fill: #fff; stroke: var(--theme-red); stroke-width: 1.2; }
.drs-fig .pod-label { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.drs-fig .kcm { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 2; stroke-dasharray: 6 4; }
.drs-fig .kcm-title { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; font-family: monospace; }
.drs-fig .kcm-name { fill: var(--theme-navy); font-size: 12px; font-weight: 700; }
.drs-fig .kcm-do { fill: var(--theme-gray-700); font-size: 11px; }
.drs-fig .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.drs-fig .arrow-head { fill: var(--theme-gray-500); }
.drs-fig .flow-title { fill: var(--theme-navy); font-size: 12px; font-weight: 700; }
.drs-fig .stage { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1; }
.drs-fig .stage-title { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; text-anchor: middle; }
.drs-fig .row-label { font-size: 12px; font-weight: 700; dominant-baseline: central; font-family: monospace; }
.drs-fig .row-label.old { fill: var(--theme-gray-500); }
.drs-fig .row-label.new { fill: var(--theme-red); }
.drs-fig .dot.old { fill: var(--theme-gray-500); }
.drs-fig .dot.new { fill: var(--theme-red); }
.drs-fig .dot.empty { fill: none; stroke: var(--theme-gray-500); stroke-width: 1; stroke-dasharray: 3 3; }
.drs-fig .row-count { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
</style>

---
title: maxSurge と maxUnavailable
# 本編の プロファイルを消して移すと? からリンクする
routeAlias: rolling-update
---

入れ替えの途中で、Pod の数が *replicas からどれだけずれてよいか*を決める

<svg class="ru-fig" viewBox="0 0 760 296" role="img" aria-label="replicas が 1 のとき、maxSurge 25% は 0.25 を切り上げて 1 になり、最大 2 個まで同時に動いてよい。maxUnavailable 25% は 0.25 を切り捨てて 0 になり、Ready の Pod が 0 個になってはいけない。そのため入れ替えは、古い Pod 1 個に新しい Pod を足し、新しい Pod が Ready になってから古い Pod を消す。ただしこの決まりを守るのは Deployment コントローラーだけで、Fargate プロファイルの削除のように外から Pod を止める処理には効かない">
  <defs>
    <marker id="ru-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path class="arrow-head" d="M0,0 L10,5 L0,10 z" />
    </marker>
  </defs>
  <!-- 2 つの設定 -->
  <rect class="box" x="20" y="10" width="350" height="92" rx="8" />
  <text class="box-title" x="36" y="30">maxSurge 25%</text>
  <text class="box-sub" x="36" y="52">replicas より何個多くてよいか</text>
  <text class="calc" x="36" y="74">25% × 1 = 0.25 → 切り上げて 1</text>
  <text class="res" x="36" y="94">最大 2 個まで同時に動いてよい</text>
  <rect class="box" x="390" y="10" width="350" height="92" rx="8" />
  <text class="box-title" x="406" y="30">maxUnavailable 25%</text>
  <text class="box-sub" x="406" y="52">replicas より何個少なくてよいか</text>
  <text class="calc" x="406" y="74">25% × 1 = 0.25 → 切り捨てて 0</text>
  <text class="res" x="406" y="94">Ready の Pod を 0 個にしない</text>
  <!-- replicas 1 の入れ替え -->
  <text class="flow-title" x="20" y="126">replicas 1 の入れ替え</text>
  <rect class="stage" x="20" y="136" width="160" height="62" rx="8" />
  <text class="stage-title" x="100" y="152">はじめ</text>
  <circle class="dot old" cx="100" cy="178" r="10" />
  <rect class="stage" x="214" y="136" width="160" height="62" rx="8" />
  <text class="stage-title" x="294" y="152">新しい Pod を足す</text>
  <circle class="dot old" cx="280" cy="178" r="10" />
  <circle class="dot boot" cx="308" cy="178" r="10" />
  <rect class="stage" x="408" y="136" width="160" height="62" rx="8" />
  <text class="stage-title" x="488" y="152">Ready を待つ</text>
  <circle class="dot old" cx="474" cy="178" r="10" />
  <circle class="dot new" cx="502" cy="178" r="10" />
  <rect class="stage" x="602" y="136" width="138" height="62" rx="8" />
  <text class="stage-title" x="671" y="152">古い Pod を消す</text>
  <circle class="dot new" cx="671" cy="178" r="10" />
  <line class="flow" x1="182" y1="167" x2="210" y2="167" marker-end="url(#ru-arrow)" />
  <line class="flow" x1="376" y1="167" x2="404" y2="167" marker-end="url(#ru-arrow)" />
  <line class="flow" x1="570" y1="167" x2="598" y2="167" marker-end="url(#ru-arrow)" />
  <text class="note" x="294" y="214">surge 1 なので足せる</text>
  <text class="note" x="671" y="214">Ready が 1 個残るので消せる</text>
  <!-- 効かないとき -->
  <line class="sep" x1="20" y1="232" x2="740" y2="232" />
  <text class="warn-title" x="20" y="252">外から止められると効かない</text>
  <rect class="chip" x="20" y="262" width="200" height="26" rx="13" />
  <text class="chip-t" x="120" y="275">Fargate プロファイルの削除</text>
  <line class="flow red" x1="220" y1="275" x2="252" y2="275" marker-end="url(#ru-arrow)" />
  <circle class="dot old" cx="268" cy="275" r="10" />
  <text class="stop" x="268" y="275">✕</text>
  <text class="warn" x="290" y="275">Deployment コントローラーの外の処理なので、この決まりを知らずに Pod を止める</text>
</svg>

<small>両方を 0 にはできない (足しても減らしてもいけなくなり、入れ替えが進まない)。足す側を切り上げるのはそのため</small>

<div class="refs">

参考: [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

</div>

<style>
.ru-fig { display: block; width: 100%; max-height: 20rem; margin-top: 0.5rem; color: var(--theme-text); }
.ru-fig .box { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.ru-fig .box-title { fill: var(--theme-red); font-size: 14px; font-weight: 700; font-family: monospace; dominant-baseline: central; }
.ru-fig .box-sub { fill: var(--theme-gray-700); font-size: 12px; dominant-baseline: central; }
.ru-fig .calc { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.ru-fig .res { fill: var(--theme-red); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.ru-fig .flow-title { fill: var(--theme-navy); font-size: 12px; font-weight: 700; }
.ru-fig .stage { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1; }
.ru-fig .stage-title { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ru-fig .dot.old { fill: var(--theme-gray-500); }
.ru-fig .dot.new { fill: var(--theme-red); }
.ru-fig .dot.boot { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 3 2; }
.ru-fig .note { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.ru-fig .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.ru-fig .flow.red { stroke: var(--theme-red); }
.ru-fig .arrow-head { fill: var(--theme-gray-500); }
.ru-fig .sep { stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1; }
.ru-fig .warn-title { fill: var(--theme-red); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.ru-fig .chip { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; }
.ru-fig .chip-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ru-fig .stop { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ru-fig .warn { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
</style>

---
title: admission webhook とは
# webhook と 2 つのスケジューラー、サイドカーを自動で入れる仕組み からリンクする
routeAlias: admission-webhook
---

kube-apiserver は保存する前に、*外のプログラムに問い合わせて* Pod を書き換えてもらえる

<svg class="aw-fig" viewBox="0 0 760 300" role="img" aria-label="kubectl やコントローラーが Pod を作ると、kube-apiserver は認証、認可、書き換え (mutating)、形式の確認、受け入れ判定 (validating) の順に処理してから etcd に保存する。この流れは Kubernetes 標準。書き換えの段階で、登録された webhook の中身に HTTPS で問い合わせる。中身の置き場所は 2 種類で、Fargate の webhook は AWS 側にあって見えない。New Relic の infra-operator や LB Controller の webhook はクラスターの中の Pod">
  <defs>
    <marker id="aw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path class="arrow-head" d="M0,0 L10,5 L0,10 z" />
    </marker>
  </defs>
  <!-- 依頼する側 -->
  <rect class="req" x="6" y="50" width="96" height="60" rx="8" />
  <text class="req-t" x="54" y="72">kubectl・</text>
  <text class="req-t" x="54" y="90">コントローラー</text>
  <line class="flow" x1="102" y1="80" x2="128" y2="80" marker-end="url(#aw-arrow)" />
  <!-- kube-apiserver の中の流れ (Kubernetes 標準) -->
  <rect class="api" x="116" y="14" width="638" height="124" rx="10" />
  <text class="api-t" x="132" y="32">kube-apiserver</text>
  <text class="std" x="740" y="32">Kubernetes 標準</text>
  <rect class="stage" x="132" y="56" width="92" height="48" rx="6" />
  <text class="stage-t" x="178" y="80">認証</text>
  <rect class="stage" x="236" y="56" width="92" height="48" rx="6" />
  <text class="stage-t" x="282" y="80">認可</text>
  <rect class="stage hl" x="340" y="56" width="92" height="48" rx="6" />
  <text class="stage-t hl" x="386" y="72">書き換え</text>
  <text class="stage-n hl" x="386" y="90">mutating</text>
  <rect class="stage" x="444" y="56" width="92" height="48" rx="6" />
  <text class="stage-t" x="490" y="80">形式の確認</text>
  <rect class="stage hl" x="548" y="56" width="92" height="48" rx="6" />
  <text class="stage-t hl" x="594" y="72">受け入れ判定</text>
  <text class="stage-n hl" x="594" y="90">validating</text>
  <rect class="stage save" x="652" y="56" width="92" height="48" rx="6" />
  <text class="stage-t" x="698" y="80">etcd に保存</text>
  <text class="stage-n" x="594" y="122">こちらも同じ形で問い合わせる</text>
  <!-- 問い合わせ -->
  <line class="flow red" x1="386" y1="104" x2="386" y2="150" />
  <path class="flow red" d="M386,150 H195 V170" marker-end="url(#aw-arrow)" />
  <path class="flow red" d="M386,150 H565 V170" marker-end="url(#aw-arrow)" />
  <text class="ask" x="394" y="161">HTTPS で問い合わせる</text>
  <!-- 中身: AWS 側 -->
  <rect class="zone aws" x="20" y="172" width="350" height="88" rx="8" />
  <text class="zone-t" x="36" y="192">AWS 側 (見えない)</text>
  <text class="item mono" x="36" y="218">0500-amazon-eks-fargate-mutation</text>
  <text class="item-n" x="36" y="240">Fargate プロファイルに合えば宛先を書く</text>
  <!-- 中身: クラスターの中の Pod -->
  <rect class="zone dp" x="390" y="172" width="350" height="88" rx="8" />
  <text class="zone-t red" x="406" y="192">Data Plane の Pod</text>
  <text class="item" x="406" y="218">New Relic の infra-operator</text>
  <text class="item-n" x="590" y="218">サイドカーを書き足す</text>
  <text class="item" x="406" y="242">LB Controller</text>
  <text class="item-n" x="590" y="242">落ちていると Pod を作れない</text>
  <!-- 注 -->
  <text class="foot" x="380" y="286">どこへ問い合わせるかは MutatingWebhookConfiguration に登録する (dev のクラスターには 6 つ)</text>
</svg>

<small>LB Controller の webhook は <code>failurePolicy: Fail</code>。問い合わせ先の Pod が動いていないと、Pod の作成が失敗する</small>

<Link to="scheduler-name" class="back-link">← webhook と 2 つのスケジューラー に戻る</Link>

<div class="refs">

参考: [Dynamic Admission Control](https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/)

</div>

<style>
.aw-fig { display: block; width: 100%; max-height: 20rem; margin-top: 0.5rem; color: var(--theme-text); }
.aw-fig .req { fill: var(--theme-red); }
.aw-fig .req-t { fill: #fff; font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.aw-fig .api { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 2; }
.aw-fig .api-t { fill: var(--theme-navy); font-size: 13px; font-weight: 700; font-family: monospace; dominant-baseline: central; }
.aw-fig .std { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: end; dominant-baseline: central; }
.aw-fig .stage { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.2; }
.aw-fig .stage.hl { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.aw-fig .stage.save { stroke: var(--theme-navy); stroke-width: 1.5; }
.aw-fig .stage-t { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.aw-fig .stage-t.hl { fill: var(--theme-red); }
.aw-fig .stage-n { fill: var(--theme-gray-700); font-size: 10px; text-anchor: middle; dominant-baseline: central; }
.aw-fig .stage-n.hl { fill: var(--theme-red); font-family: monospace; }
.aw-fig .flow { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.aw-fig .flow.red { stroke: var(--theme-red); }
.aw-fig .arrow-head { fill: var(--theme-gray-500); }
.aw-fig .ask { fill: var(--theme-red); font-size: 11px; font-weight: 700; dominant-baseline: central; }
.aw-fig .zone.aws { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; stroke-dasharray: 6 4; }
.aw-fig .zone.dp { fill: #fff; stroke: var(--theme-red); stroke-width: 2; }
.aw-fig .zone-t { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.aw-fig .zone-t.red { fill: var(--theme-red); }
.aw-fig .item { fill: var(--theme-text); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.aw-fig .item.mono { font-family: monospace; font-size: 11px; }
.aw-fig .item-n { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.aw-fig .foot { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
</style>

---
title: YAML を図にする (1) Deployment
# webhook と 2 つのスケジューラー からリンクする。YAML の行と図の部品を、クリックごとに 1 組ずつ対応させる
routeAlias: yaml-deployment
clicks: 5
---

YAML の *1 行ずつが、図のどの部品になるか*を見る

<div class="yd-wrap">
<div class="yd-code">

```yaml {all|2-5|7|11,15-18|11-14|8-10}
apiVersion: apps/v1
kind: Deployment       # 何を作るか
metadata:
  name: api            # 名前
  namespace: app       # 名前の区切り
spec:                  # Deployment の設定
  replicas: 3          # Pod の数 → ReplicaSet
  selector:            # 数える Pod の条件
    matchLabels:
      app: api
  template:            # Pod の型紙
    metadata:
      labels:          # Pod の名札
        app: api
    spec:              # Pod の中身
      containers:
        - name: api
          image: api:1.0
```

</div>
<div class="yd-right">
<svg class="yd-fig" viewBox="0 0 420 320" role="img" aria-label="Deployment の YAML と図の対応。kind と metadata は namespace app の中の Deployment api という箱になる。replicas 3 は、ReplicaSet が Pod を 3 個に保つことになる。template の spec は Pod の中身で、どの Pod にも api:1.0 のコンテナが入る。template の labels は Pod に付く名札 app: api になる。selector は、名札 app: api の Pod を自分の Pod として数える線になる">
  <defs>
    <marker id="yd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <!-- 1. kind と metadata: namespace の中の Deployment -->
  <g v-if="$clicks >= 1" class="show" :class="{ now: $clicks === 1 }">
    <rect class="ns" x="6" y="6" width="408" height="308" rx="10" />
    <text class="ns-t" x="20" y="26">namespace: app</text>
    <rect class="res hl-1" x="130" y="40" width="160" height="40" rx="6" />
    <text class="res-t" x="210" y="60">Deployment: api</text>
  </g>
  <!-- 2. replicas: ReplicaSet が Pod を 3 個に保つ -->
  <g v-if="$clicks >= 2" class="show" :class="{ now: $clicks === 2 }">
    <line class="line" x1="210" y1="80" x2="210" y2="104" marker-end="url(#yd-arrow)" />
    <rect class="res hl-2" x="130" y="106" width="160" height="44" rx="6" />
    <text class="res-t" x="210" y="121">ReplicaSet</text>
    <text class="res-n" x="210" y="139">Pod を 3 個に保つ</text>
    <path class="line" d="M210,150 V166 M85,166 H335 M85,166 V184 M210,166 V184 M335,166 V184" />
    <template v-for="x in [30, 155, 280]" :key="x">
      <rect class="pod hl-2" :x="x" y="186" width="110" height="112" rx="8" />
      <text class="pod-t" :x="x + 10" y="202">Pod</text>
    </template>
  </g>
  <!-- 3. template.spec: Pod の中身 -->
  <g v-if="$clicks >= 3" class="show" :class="{ now: $clicks === 3 }">
    <template v-for="x in [30, 155, 280]" :key="x">
      <rect class="ctr hl-3" :x="x + 10" y="214" width="90" height="30" rx="4" />
      <text class="ctr-t" :x="x + 55" y="229">api:1.0</text>
    </template>
  </g>
  <!-- 4. template.metadata.labels: Pod の名札 -->
  <g v-if="$clicks >= 4" class="show" :class="{ now: $clicks === 4 }">
    <template v-for="x in [30, 155, 280]" :key="x">
      <rect class="tag hl-4" :x="x + 15" y="256" width="80" height="22" rx="11" />
      <text class="tag-t" :x="x + 55" y="267">app: api</text>
    </template>
  </g>
  <!-- 5. selector: 名札で自分の Pod を数える -->
  <g v-if="$clicks >= 5" class="show" :class="{ now: $clicks === 5 }">
    <path class="line sel" d="M290,128 H398 V252" marker-end="url(#yd-arrow)" />
    <text class="sel-t" x="300" y="118">selector</text>
    <rect class="sel-band" x="38" y="252" width="364" height="30" rx="15" />
  </g>
</svg>
<p class="yd-cap" v-if="$clicks === 0">この YAML が 1 つのリソース。kube-api-server を通して etcd に保存される</p>
<p class="yd-cap" v-if="$clicks === 1"><b>kind・metadata</b>: 何を、どの namespace に、何という名前で作るか</p>
<p class="yd-cap" v-if="$clicks === 2"><b>replicas</b>: Pod を何個に保つか。数を保つのは、Deployment が作る ReplicaSet</p>
<p class="yd-cap" v-if="$clicks === 3"><b>template の spec</b>: 作る Pod の中身。どの Pod にも同じコンテナが入る</p>
<p class="yd-cap" v-if="$clicks === 4"><b>template の labels</b>: 作る Pod に付ける名札</p>
<p class="yd-cap" v-if="$clicks >= 5"><b>selector</b>: どの名札の Pod を、自分の Pod として数えるか</p>
</div>
</div>

<span class="back-link"><Link to="scheduler-name">← webhook と 2 つのスケジューラーに戻る</Link></span>

<div class="refs">

参考: [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) / [Labels and Selectors](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/)

</div>

<style>
.yd-wrap { display: grid; grid-template-columns: 0.85fr 1fr; gap: 1.25rem; align-items: start; margin-top: 0.5rem; }
.yd-code { min-width: 0; --slidev-code-font-size: 0.62rem; --slidev-code-line-height: 1.5; }
.yd-code > * { margin: 0 !important; }
.yd-fig { display: block; width: 100%; max-height: 17.5rem; color: var(--theme-text); }
.yd-fig .ns { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.yd-fig .ns-t { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; font-family: monospace; dominant-baseline: central; }
.yd-fig .res { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.yd-fig .res-t { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.yd-fig .res-n { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.yd-fig .pod { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.yd-fig .pod-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.yd-fig .ctr { fill: var(--theme-navy); }
.yd-fig .ctr-t { fill: #fff; font-size: 12px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.yd-fig .tag { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.2; }
.yd-fig .tag-t { fill: var(--theme-gray-700); font-size: 11px; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.yd-fig .line { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.yd-fig .line.sel { stroke: var(--theme-red); stroke-width: 2; }
.yd-fig .sel-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; font-family: monospace; dominant-baseline: central; }
.yd-fig .sel-band { fill: none; stroke: var(--theme-red); stroke-width: 2; }
/* 今のクリックで出た部品を、YAML の強調と同じ赤で太く縁取る */
.yd-fig .now .hl-1, .yd-fig .now .hl-2, .yd-fig .now .hl-3, .yd-fig .now .hl-4 { stroke: var(--theme-red); stroke-width: 3; }
.yd-fig .show { animation: yd-in 0.4s var(--theme-ease-out, ease-out) both; }
@keyframes yd-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.slidev-layout .yd-cap { margin: 0.4rem 0 0; font-size: var(--theme-font-size-caption); color: var(--theme-text); }
.slidev-layout .yd-cap b { color: var(--theme-red); }
</style>

---
title: YAML を図にする (2) Pod
# YAML を図にする (1) の続き。kubectl get pod -o yaml の実物の行を、だれが書いたかと図の動きに対応させる
routeAlias: yaml-pod
clicks: 4
---

実物の Pod の YAML には、*自分で書いていない行*がある。だれが書いたかを図で見る

<div class="yd-wrap">
<div class="yd-code">

```yaml {all|8-10|15|16|17-19}
apiVersion: v1
kind: Pod
metadata:
  name: api-7f77b-x2k
  namespace: app
  labels:              # template から写した
    app: api
  ownerReferences:     # 作った親
    - kind: ReplicaSet
      name: api-7f77b
spec:
  containers:          # template から写した
    - name: api
      image: api:1.0
  schedulerName: default-scheduler  # 担当
  nodeName: node-1     # 載せ先 (scheduler が書く)
status:                # 今の状態 (kubelet が書く)
  phase: Running
  podIP: 10.0.12.197
```

</div>
<div class="yd-right">
<svg class="yp-fig" viewBox="0 0 420 320" role="img" aria-label="Pod の YAML のうち自分で書いていない行と、それを書いたもの。ownerReferences は、template を写して Pod を作った ReplicaSet。schedulerName は担当のスケジューラーで、書かなければ default-scheduler が入る。nodeName はスケジューラーが書く載せ先の Node。status は、その Node の kubelet が Pod を起動したあとに書く今の状態。どれも kube-api-server を通して書く">
  <defs>
    <marker id="yp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="plane" x="6" y="6" width="170" height="308" rx="10" />
  <text class="plane-t" x="20" y="26">Control Plane</text>
  <text class="plane-n" x="91" y="284">どれも kube-api-server を</text>
  <text class="plane-n" x="91" y="300">通して書く</text>
  <rect class="plane" x="190" y="6" width="224" height="308" rx="10" />
  <text class="plane-t" x="204" y="26">Data Plane</text>
  <rect class="res" :class="{ now: $clicks === 1 }" x="20" y="44" width="120" height="44" rx="6" />
  <text class="res-t" x="80" y="59">ReplicaSet</text>
  <text class="res-n mono" x="80" y="77">api-7f77b</text>
  <rect class="res" :class="{ now: $clicks === 2 || $clicks === 3 }" x="20" y="150" width="142" height="44" rx="6" />
  <text class="res-t mono" x="91" y="172">default-scheduler</text>
  <rect class="node" x="204" y="150" width="196" height="160" rx="8" />
  <text class="node-t" x="216" y="171">Node: node-1</text>
  <rect class="res" :class="{ now: $clicks === 4 }" x="312" y="158" width="78" height="26" rx="5" />
  <text class="res-t small" x="351" y="171">kubelet</text>
  <!-- Pod。nodeName が書かれるまではどの Node にもいない。node-1 の kubelet が起動すると Node の中に入る -->
  <g class="yp-pod" :class="{ placed: $clicks >= 4 }">
    <rect class="pod" :class="{ now: $clicks === 1 }" x="246" y="44" width="140" height="76" rx="8" />
    <text class="pod-t" x="258" y="60">Pod</text>
    <text class="pod-n mono" x="258" y="78">api-7f77b-x2k</text>
    <g v-if="$clicks >= 3" class="show">
      <rect class="tag" x="256" y="88" width="120" height="22" rx="11" />
      <text class="tag-t" x="316" y="99">nodeName: node-1</text>
    </g>
  </g>
  <text v-if="$clicks < 3" class="none" x="316" y="134">まだどの Node にもいない</text>
  <!-- 1〜3 の線は Pod に向ける。4 では Pod が Node へ動くので消す -->
  <g v-if="$clicks >= 1 && $clicks <= 3" class="show">
    <path class="line" d="M140,54 H244" marker-end="url(#yp-arrow)" />
    <text class="lbl" x="215" y="45">作る</text>
  </g>
  <g v-if="$clicks >= 2 && $clicks <= 3" class="show">
    <path class="line" d="M152,150 V76 H244" marker-end="url(#yp-arrow)" />
    <text class="lbl" x="215" y="67">拾う</text>
  </g>
  <g v-if="$clicks === 3" class="show">
    <path class="line" d="M162,180 H184 V99 H254" marker-end="url(#yp-arrow)" />
    <text class="lbl" x="120" y="210">載せ先を書く</text>
  </g>
  <!-- 4. status: kubelet が起動して書く -->
  <g v-if="$clicks >= 4" class="show late">
    <path class="line" d="M351,184 V208" marker-end="url(#yp-arrow)" />
    <text class="lbl end" x="343" y="197">起動・status を書く</text>
  </g>
</svg>
<p class="yd-cap" v-if="$clicks === 0"><code>kubectl get pod -o yaml</code> で見える実物 (一部)。labels と containers は template から写した行</p>
<p class="yd-cap" v-if="$clicks === 1"><b>ownerReferences</b>: この Pod を作った親。ReplicaSet が template を写して作った</p>
<p class="yd-cap" v-if="$clicks === 2"><b>schedulerName</b>: 担当のスケジューラー。書かなければ default-scheduler が入る (Fargate では webhook が書き換える)</p>
<p class="yd-cap" v-if="$clicks === 3"><b>nodeName</b>: スケジューラーが書く載せ先。スケジューラーは書くだけで、Pod は動かさない</p>
<p class="yd-cap" v-if="$clicks >= 4"><b>status</b>: node-1 の kubelet が起動して書く今の状態。spec は「こうしたい」、status は「今こう」</p>
</div>
</div>

<span class="back-link"><Link to="yaml-deployment">← YAML を図にする (1) に戻る</Link></span>

<div class="refs">

参考: [Pods](https://kubernetes.io/docs/concepts/workloads/pods/) / [Kubernetes Scheduler](https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/)

</div>

<style>
.yd-wrap { display: grid; grid-template-columns: 0.85fr 1fr; gap: 1.25rem; align-items: start; margin-top: 0.5rem; }
.yd-code { min-width: 0; --slidev-code-font-size: 0.62rem; --slidev-code-line-height: 1.5; }
.yd-code > * { margin: 0 !important; }
.yp-fig { display: block; width: 100%; max-height: 17.5rem; color: var(--theme-text); }
.yp-fig .plane { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.yp-fig .plane-t { fill: currentColor; font-size: 13px; font-weight: 700; dominant-baseline: central; }
.yp-fig .plane-n { fill: var(--theme-gray-700); font-size: 10px; text-anchor: middle; dominant-baseline: central; }
.yp-fig .res { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.yp-fig .res-t { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.yp-fig .res-t.small { font-size: 11px; }
.yp-fig .res-n { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.yp-fig .mono { font-family: monospace; }
.yp-fig .node { fill: #fff; stroke: currentColor; stroke-width: 1.5; }
.yp-fig .node-t { fill: currentColor; font-size: 12px; font-weight: 700; dominant-baseline: central; }
.yp-fig .pod { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.yp-fig .pod-t { fill: var(--theme-red); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.yp-fig .pod-n { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.yp-fig .yp-pod { transition: transform 0.8s var(--theme-ease-out, ease-out); }
.yp-fig .yp-pod.placed { transform: translate(-30px, 166px); }
.yp-fig .none { fill: var(--theme-gray-500); font-size: 10px; text-anchor: middle; dominant-baseline: central; }
.yp-fig .tag { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; }
.yp-fig .tag-t { fill: var(--theme-navy); font-size: 11px; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.yp-fig .line { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.yp-fig .lbl { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.yp-fig .lbl.end { text-anchor: end; }
.yp-fig .now { stroke: var(--theme-red); stroke-width: 3; }
.yp-fig .show { animation: yp-in 0.4s var(--theme-ease-out, ease-out) both; }
.yp-fig .show.late { animation-delay: 0.7s; }
@keyframes yp-in { from { opacity: 0; } to { opacity: 1; } }
.slidev-layout .yd-cap { margin: 0.4rem 0 0; font-size: var(--theme-font-size-caption); color: var(--theme-text); }
.slidev-layout .yd-cap b { color: var(--theme-red); }
</style>

---
title: webhook と 2 つのスケジューラー
# 本編の Fargate プロファイルとはと、Pod を Fargate から Node に移す からリンクする。
# クリックごとに ① webhook が宛先を書く → ② Fargate → ③ EC2 の Node の順に Pod の行き先を示す
routeAlias: scheduler-name
---

webhook は Pod に*宛先を書くだけ*。同時に動く 2 つのスケジューラーが、*自分宛ての Pod だけ*を受け持つ

<svg class="so-fig" viewBox="0 0 960 440" role="img" aria-label="EKS クラスターの全体図。Control Plane は AWS が管理し、中に kube-api-server、etcd、EKS の webhook、default-scheduler、fargate-scheduler が同時に動いている。Fargate プロファイルは etcd ではなく EKS の API にある。Data Plane には Fargate の VM と EC2 の Node が並ぶ。① Pod を作ると、API サーバーが保存する前に webhook がプロファイルと照らし合わせ、合えば schedulerName に fargate-scheduler と書き、合わなければ何も書かず既定の default-scheduler になる。② fargate-scheduler は自分宛ての Pod のために VM を作って割り当てる。③ default-scheduler は自分宛ての Pod を今ある EC2 の Node から選んで割り当て、置けなければ Auto Mode が Node を足す">
  <defs>
    <marker id="so-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- クラスター -->
  <rect class="frame" x="10" y="10" width="940" height="420" rx="14" />
  <text class="frame-t" x="30" y="38">EKS Cluster</text>

  <!-- Control Plane -->
  <rect class="cp" x="30" y="56" width="420" height="360" rx="10" />
  <text class="plane-t" x="48" y="82">Control Plane</text>
  <text class="plane-n" x="432" y="82">AWS が管理 (利用者からは見えない)</text>
  <rect class="box" x="50" y="100" width="90" height="50" rx="6" />
  <text class="box-t" x="95" y="125">etcd</text>
  <line class="line" x1="168" y1="125" x2="142" y2="125" marker-end="url(#so-arrow)" />
  <rect class="box" x="170" y="100" width="260" height="50" rx="6" />
  <text class="box-t" x="300" y="125">kube-api-server</text>
  <rect class="eks-api" x="50" y="172" width="110" height="90" rx="6" />
  <text class="eks-t" x="105" y="200">Fargate</text>
  <text class="eks-t" x="105" y="218">プロファイル</text>
  <text class="eks-n" x="105" y="240">EKS の API に保存</text>
  <rect class="box" x="190" y="172" width="240" height="90" rx="6" />
  <text class="box-t" x="310" y="189">① EKS の webhook (保存する前)</text>
  <text class="box-n where" x="310" y="206">Pod の spec.schedulerName に書く</text>
  <!-- webhook の分かれ道のうち、今の段で通るほうだけに印を付ける。文字より先に描いて、文字の下に敷く -->
  <rect v-if="$clicks === 2" class="marker" x="204" y="216" width="212" height="20" rx="3" />
  <rect v-if="$clicks >= 3" class="marker" x="204" y="236" width="212" height="20" rx="3" />
  <text class="box-n" x="310" y="226">合う → <tspan class="em">fargate-scheduler</tspan> と書く</text>
  <text class="box-n" x="310" y="246">合わない → 書かない (既定の default)</text>
  <line class="line" x1="300" y1="152" x2="300" y2="170" marker-start="url(#so-arrow)" marker-end="url(#so-arrow)" />
  <rect class="box" x="50" y="282" width="180" height="80" rx="6" />
  <text class="box-t mono" x="140" y="301">③ default-scheduler</text>
  <text class="box-n" x="140" y="322">今ある Node から選ぶ</text>
  <text class="box-n em" x="140" y="342">置けなければ Auto Mode が足す</text>
  <rect class="box" x="250" y="282" width="180" height="80" rx="6" />
  <text class="box-t mono" x="340" y="301">② fargate-scheduler</text>
  <text class="box-n" x="340" y="322">Pod 専用の VM を作って</text>
  <text class="box-n" x="340" y="342">割り当てる (AWS)</text>

  <!-- Data Plane -->
  <rect class="dp" x="470" y="56" width="460" height="360" rx="10" />
  <text class="plane-t" x="488" y="82">Data Plane</text>
  <rect class="vm" x="490" y="100" width="200" height="125" rx="8" />
  <text class="node-t" x="504" y="122">Fargate の VM</text>
  <rect class="pod" x="530" y="150" width="120" height="44" rx="6" />
  <text class="pod-t" x="590" y="172">Pod</text>
  <rect class="node" x="710" y="100" width="200" height="270" rx="8" />
  <text class="node-t" x="724" y="122">EC2 の Node</text>
  <rect class="pod" x="750" y="150" width="120" height="44" rx="6" />
  <text class="pod-t" x="810" y="172">Pod</text>
  <rect class="pod" x="750" y="210" width="120" height="44" rx="6" />
  <text class="pod-t" x="810" y="232">Pod</text>

  <!-- ① Pod を作ると、保存する前に webhook がプロファイルと照らし合わせて宛先を書く -->
  <g v-click="1">
    <rect class="pod new" x="150" y="16" width="140" height="30" rx="6" />
    <text class="pod-t" x="220" y="31">新しい Pod を作る</text>
    <line class="line red" x1="220" y1="46" x2="220" y2="98" marker-end="url(#so-arrow)" />
    <rect class="hl" x="190" y="172" width="240" height="90" rx="6" />
    <line class="line red" x1="162" y1="217" x2="188" y2="217" marker-end="url(#so-arrow)" />
  </g>

  <!-- ② fargate-scheduler 宛ての Pod: VM を作って割り当てる -->
  <g v-click="2">
    <rect class="hl" x="250" y="282" width="180" height="80" rx="6" />
    <path class="line red" d="M432,322 H488" marker-end="url(#so-arrow)" />
    <g class="pop">
      <rect class="vm new" x="490" y="245" width="200" height="125" rx="8" />
      <text class="node-t red" x="504" y="267">新しい Fargate の VM</text>
      <rect class="pod" x="530" y="295" width="120" height="44" rx="6" />
      <text class="pod-t" x="590" y="317">Pod</text>
    </g>
  </g>

  <!-- ③ default-scheduler 宛ての Pod: 今ある EC2 の Node から選ぶ -->
  <g v-click="3">
    <rect class="hl" x="50" y="282" width="180" height="80" rx="6" />
    <path class="line red" d="M140,364 V394 H810 V372" marker-end="url(#so-arrow)" />
    <text class="flow-t" x="640" y="406">今ある Node を選ぶ</text>
    <g class="pop">
      <rect class="pod" x="750" y="300" width="120" height="44" rx="6" />
      <text class="pod-t" x="810" y="322">Pod</text>
    </g>
  </g>
</svg>

<div class="so-notes">
<p class="so-foot">宛先は作るときにしか書かれない。プロファイルを消すと、削除が終わったときに Fargate の Pod が止められ、作り直された Pod が ① を通り直す</p>
<p>今の宛先は <code>kubectl get pod -o jsonpath='{.items[*].spec.schedulerName}'</code> で見られる / <Link to="yaml-deployment">YAML を図にする →</Link> / <Link to="admission-webhook">admission webhook とは →</Link></p>
</div>

<span class="back-link"><Link to="fargate-profile">← Fargate プロファイルとはに戻る</Link> / <Link to="move-pods">Pod を Fargate から Node に移すに戻る</Link></span>

<div class="refs">

参考: [Define which Pods use AWS Fargate when launched](https://docs.aws.amazon.com/eks/latest/userguide/fargate-profile.html) / [Configure Multiple Schedulers](https://kubernetes.io/docs/tasks/extend-kubernetes/configure-multiple-schedulers/)

</div>

<style>
.so-fig { display: block; width: 100%; max-height: 19.5rem; margin-top: 0.25rem; color: var(--theme-text); }
.so-fig .frame { fill: none; stroke: currentColor; stroke-width: 2; }
.so-fig .frame-t { fill: currentColor; font-size: 16px; font-weight: 700; dominant-baseline: central; }
.so-fig .cp { fill: var(--theme-gray-100); stroke: var(--theme-gray-500); stroke-width: 1.5; }
.so-fig .dp { fill: #fff; stroke: currentColor; stroke-width: 1.5; }
.so-fig .plane-t { fill: currentColor; font-size: 14px; font-weight: 700; dominant-baseline: central; }
.so-fig .plane-n { fill: var(--theme-gray-700); font-size: 11px; text-anchor: end; dominant-baseline: central; }
.so-fig .box { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.so-fig .box-t { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.so-fig .box-t.mono { font-family: monospace; font-size: 12px; }
.so-fig .box-n { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.so-fig .box-n.where { fill: var(--theme-navy); font-size: 10px; font-family: monospace; }
.so-fig .box-n .em, .so-fig .box-n.em { fill: var(--theme-red); font-weight: 700; }
.so-fig .eks-api { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.so-fig .eks-t { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.so-fig .eks-n { fill: var(--theme-gray-700); font-size: 9px; text-anchor: middle; dominant-baseline: central; }
.so-fig .vm, .so-fig .node { fill: #fff; stroke: currentColor; stroke-width: 1.5; }
.so-fig .vm.new { stroke: var(--theme-red); stroke-width: 2; }
.so-fig .node-t { fill: currentColor; font-size: 12px; font-weight: 700; dominant-baseline: central; }
.so-fig .node-t.red { fill: var(--theme-red); }
.so-fig .pod { fill: var(--theme-red); }
.so-fig .pod-t { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.so-fig .line { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.so-fig .line.red { stroke: var(--theme-red); stroke-width: 2; }
.so-fig .hl { fill: none; stroke: var(--theme-red); stroke-width: 3; }
/* 今の段で通る webhook の分かれ道に、蛍光ペンのように色を敷く */
.so-fig .marker { fill: #ffe066; }
.so-fig .flow-t { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.so-fig .slidev-vclick-target:not(.slidev-vclick-hidden) .pop { transform-box: fill-box; transform-origin: center; animation: so-pop 0.5s var(--theme-ease-out, ease-out) 0.2s both; }
@keyframes so-pop { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: scale(1); } }
.slidev-layout .so-notes p { margin: 0.15rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); line-height: 1.5; }
.slidev-layout .so-notes .so-foot { color: var(--theme-red); font-weight: 700; }
</style>

---
title: 分けたい Pod は Node ごと分ける
# Appendix の taint とは から戻ってくる
routeAlias: node-split
---

同じ Node の Pod はカーネルを共有する。Node に抜け出されると、*隣の Pod にも届く*

<div class="split">

<svg class="split-fig" viewBox="0 0 560 270" role="img" aria-label="分けないと、乗っ取られた Pod から隣の Pod の Secret に届く。NodePool で Node を分けると、抜け出されても同じ Node に盗めるものがない">
  <defs>
    <marker id="split-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <text class="col-label" x="130" y="22">分けない</text>
  <rect class="node" x="10" y="40" width="240" height="190" rx="10" />
  <text class="node-label" x="24" y="62">Node</text>
  <rect class="pod is-bad" x="30" y="80" width="200" height="50" rx="8" />
  <text class="pod-label" x="130" y="105">外から来たファイルを開く Pod</text>
  <rect class="pod" x="30" y="160" width="200" height="50" rx="8" />
  <text class="pod-label" x="130" y="185">Secret を持つ Pod</text>
  <path class="attack" d="M130,132 L130,156" marker-end="url(#split-arrow)" />
  <text class="note is-bad" x="130" y="255">隣の Pod の Secret に届く</text>

  <text class="col-label" x="430" y="22">NodePool で分ける</text>
  <rect class="node" x="300" y="40" width="250" height="82" rx="10" />
  <text class="node-label" x="314" y="60">Node (sandbox)</text>
  <rect class="pod is-bad" x="320" y="66" width="210" height="46" rx="8" />
  <text class="pod-label" x="425" y="89">外から来たファイルを開く Pod</text>
  <rect class="node" x="300" y="148" width="250" height="82" rx="10" />
  <text class="node-label" x="314" y="168">Node (general-purpose)</text>
  <rect class="pod" x="320" y="174" width="210" height="46" rx="8" />
  <text class="pod-label" x="425" y="197">Secret を持つ Pod</text>
  <text class="cross" x="425" y="135">✕</text>
  <text class="note" x="425" y="255">抜け出されても、盗めるものがない</text>
</svg>

<dl class="split-notes">
  <div v-click><dt>Fargate</dt><dd>最初から Pod ごとに VM が分かれている。分けないという選択肢はない</dd></div>
  <div v-click><dt>Auto Mode</dt><dd>最初は同じ Node に混ざる。分けたい Pod だけを選び、NodePool と taint で Node ごと分ける<br><small>通信は NetworkPolicy で絞る</small></dd></div>
</dl>

</div>

<small class="split-link"><Link to="taint">taint とは →</Link></small>

<Link to="todo-decisions" class="back-link">← 本編に戻る</Link>

<div class="refs">

参考: [Create a Node Pool for EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html) / [Taints and Tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/)

</div>

<style>
.split { display: grid; grid-template-columns: 1.4fr 1fr; gap: 1.5rem; align-items: center; }
.split-fig { display: block; width: 100%; color: var(--theme-text); }
.split-fig .col-label { fill: currentColor; font-size: 15px; font-weight: 700; text-anchor: middle; }
.split-fig .node { fill: var(--theme-gray-50); stroke: currentColor; stroke-width: 2; }
.split-fig .node-label { fill: currentColor; font-size: 12px; font-weight: 700; }
.split-fig .pod { fill: var(--theme-red); }
.split-fig .pod.is-bad { fill: var(--theme-gray-700); }
.split-fig .pod-label { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
/* 抜け出した攻撃の向き。赤の太線 */
.split-fig .attack { fill: none; stroke: var(--theme-red); stroke-width: 3; }
.split-fig .cross { fill: var(--theme-red); font-size: 22px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.split-fig .note { fill: var(--theme-muted); font-size: 13px; text-anchor: middle; }
.split-fig .note.is-bad { fill: var(--theme-red); font-weight: 700; }
.split-notes { margin: 0; }
.split-notes dt { color: var(--theme-red); font-weight: 700; }
.split-notes dd { margin: 0 0 0.6rem; }
.split-notes small { display: block; margin-top: 0.25rem; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
.split-link { display: block; font-size: var(--theme-font-size-caption); }
</style>

---
title: taint とは
# 分けたい Pod は Node ごと分ける からリンクする
routeAlias: taint
---

Node に付ける「*汚れ*」の印。その汚れを我慢できる (toleration を持つ) Pod しか乗れなくなる

<svg class="tnt-fig" viewBox="0 0 760 300" role="img" aria-label="taint は Node に付ける鍵のようなもの。taint sandbox=true:NoSchedule が付いた Node には、toleration (key: sandbox、effect: NoSchedule) を持つ Pod だけが乗れる。toleration のない Pod は乗れず、taint のない Node へ行く。toleration は乗ってもいい許可なので、行き先は nodeSelector で指定する。effect は NoSchedule が新しい Pod を乗せない、PreferNoSchedule がなるべく乗せない、NoExecute が乗っている Pod も eviction する">
  <defs>
    <marker id="tnt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- toleration を持つ Pod -->
  <rect class="pod" x="10" y="14" width="220" height="110" rx="8" />
  <text class="t-pod" x="24" y="34">分けたい Pod</text>
  <circle class="key" cx="196" cy="34" r="6" />
  <line class="key" x1="202" y1="34" x2="216" y2="34" />
  <line class="key" x1="212" y1="34" x2="212" y2="40" />
  <text class="t-code" x="24" y="56">toleration:</text>
  <text class="t-code" x="34" y="72">key: sandbox</text>
  <text class="t-code" x="34" y="88">effect: NoSchedule</text>
  <text class="t-pod-sub" x="24" y="110">nodeSelector で行き先を指定</text>

  <!-- toleration のない Pod -->
  <rect class="pod" x="10" y="144" width="220" height="54" rx="8" />
  <text class="t-pod" x="24" y="164">ふつうの Pod</text>
  <text class="t-pod-sub" x="24" y="186">toleration なし</text>

  <!-- taint 付きの Node -->
  <rect class="node" x="320" y="14" width="230" height="184" rx="10" />
  <text class="t-node" x="420" y="34">taint 付きの Node</text>
  <rect class="lock" x="512" y="32" width="16" height="12" rx="2" />
  <path class="shackle" d="M515,32 v-4 a5,5 0 0 1 10,0 v4" />
  <rect class="taint" x="334" y="48" width="202" height="24" rx="12" />
  <text class="t-taint" x="435" y="60">sandbox=true:NoSchedule</text>
  <text class="t-note" x="435" y="88">この Node を避けてほしい</text>
  <text class="t-note sub" x="435" y="104">taint は NodePool で指定する</text>

  <!-- taint のない Node -->
  <rect class="node" x="590" y="14" width="164" height="184" rx="10" />
  <text class="t-node" x="672" y="34">ふつうの Node</text>
  <rect class="none" x="612" y="48" width="120" height="24" rx="12" />
  <text class="t-none" x="672" y="60">taint なし</text>

  <g v-click="1">
    <path class="ok" d="M230,69 C292,69 300,142 356,142" marker-end="url(#tnt-arrow)" />
    <text class="t-ok" x="276" y="62">乗れる</text>
    <rect class="pod" x="360" y="126" width="150" height="32" rx="5" />
    <text class="t-pod-c" x="435" y="142">分けたい Pod</text>
  </g>

  <g v-click="2">
    <line class="ng" x1="230" y1="171" x2="300" y2="171" />
    <line class="cross" x1="302" y1="165" x2="314" y2="177" />
    <line class="cross" x1="314" y1="165" x2="302" y2="177" />
    <text class="t-ng" x="265" y="160">乗れない</text>
    <path class="ng" d="M120,198 V214 H672 V162" marker-end="url(#tnt-arrow)" />
    <text class="t-note" x="435" y="228">taint のない Node へ行く</text>
    <rect class="pod" x="607" y="126" width="130" height="32" rx="5" />
    <text class="t-pod-c" x="672" y="142">ふつうの Pod</text>
  </g>

  <!-- effect -->
  <text class="t-head" x="10" y="248">effect で避けさせる強さを決める</text>
  <rect class="eff hot" x="10" y="258" width="240" height="40" rx="6" />
  <text class="t-eff hot" x="130" y="271">NoSchedule</text>
  <text class="t-eff-d" x="130" y="288">新しい Pod を乗せない</text>
  <rect class="eff" x="260" y="258" width="240" height="40" rx="6" />
  <text class="t-eff" x="380" y="271">PreferNoSchedule</text>
  <text class="t-eff-d" x="380" y="288">なるべく乗せない</text>
  <rect class="eff" x="510" y="258" width="240" height="40" rx="6" />
  <text class="t-eff" x="630" y="271">NoExecute</text>
  <text class="t-eff-d" x="630" y="288">乗っている Pod も eviction する</text>
</svg>

<small class="tnt-note">toleration は「乗ってもいい」という許可で、行き先の指定ではない。<em>nodeSelector と組で</em>使い、分けたい Pod をその Node へ行かせる。Fargate の Node にも taint が付いている。アプリの Pod は、それを我慢する toleration を書いて Fargate に乗っていた</small>

<div class="refs">

参考: [Taints and Tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/)

</div>

<Link to="node-split" class="back-link">← 本編に戻る</Link>

<style>
.tnt-fig { display: block; width: 100%; max-height: 18rem; margin-top: 0.25rem; color: var(--theme-text); }
.tnt-fig rect.pod { fill: var(--theme-red); }
.tnt-fig rect.node { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.tnt-fig rect.lock { fill: var(--theme-red); }
.tnt-fig path.shackle { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.tnt-fig .key { fill: none; stroke: #fff; stroke-width: 2; }
.tnt-fig rect.taint { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.2; }
.tnt-fig rect.none { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.2; stroke-dasharray: 4 3; }
.tnt-fig rect.eff { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.2; }
.tnt-fig rect.eff.hot { fill: var(--theme-red-50); stroke: var(--theme-red); }
.tnt-fig path.ok { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.tnt-fig .ng { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 4 3; }
.tnt-fig .cross { stroke: var(--theme-red); stroke-width: 2.5; stroke-linecap: round; }
.tnt-fig .t-pod { fill: #fff; font-size: 13px; font-weight: 700; dominant-baseline: central; }
.tnt-fig .t-pod-sub { fill: #fff; font-size: 11px; dominant-baseline: central; }
.tnt-fig .t-pod-c { fill: #fff; font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-code { fill: #fff; font-size: 11px; font-family: monospace; dominant-baseline: central; }
.tnt-fig .t-node { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-taint { fill: var(--theme-red); font-size: 11px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-none { fill: var(--theme-gray-500); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-note { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-note.sub { font-size: 10.5px; }
.tnt-fig .t-ok { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-ng { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-head { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.tnt-fig .t-eff { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.tnt-fig .t-eff.hot { fill: var(--theme-red); }
.tnt-fig .t-eff-d { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.tnt-note { display: block; color: var(--theme-muted); font-size: var(--theme-font-size-caption); line-height: 1.5; }
</style>

---
title: drain とは
# 本編の Node の入れ替えで Pod はどう動く? からリンクする
routeAlias: drain
---

Node を止める前に、その Node の *Pod を全部 eviction して*、ほかの Node に移す作業

<svg class="dr-fig" viewBox="0 0 760 300" role="img" aria-label="drain の流れ。1 Node に新しい Pod を置かない印を付ける。kubectl drain は cordon、Karpenter は taint を使う。2 PDB を守りながら Pod を eviction する。Deployment の Pod は別の Node に作り直される。3 空になった Node を止める。Auto Mode なら EC2 を消す。Pod は SIGTERM を受けてから terminationGracePeriodSeconds (既定 30 秒) の間に後片付けをして終わり、過ぎると SIGKILL で止められる。Auto Mode は、空いた Node をまとめるとき (consolidation)、NodePool や NodeClass が変わったとき (drift)、期限切れ (expireAfter、既定 14 日、最長 21 日) のときに自動で drain する">
  <defs>
    <marker id="dr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- 1. 印を付ける -->
  <rect class="card" x="0" y="0" width="236" height="156" rx="10" />
  <text class="num" x="14" y="20">1</text>
  <text class="title" x="30" y="20">印を付ける</text>
  <rect class="node" x="14" y="36" width="208" height="66" rx="6" />
  <text class="node-t" x="24" y="50">Node</text>
  <rect class="tag" x="128" y="42" width="86" height="18" rx="9" />
  <text class="tag-t" x="171" y="51">置かない</text>
  <rect class="pod" x="24" y="70" width="56" height="20" rx="3" /><text class="pod-t" x="52" y="80">Pod</text>
  <rect class="pod" x="88" y="70" width="56" height="20" rx="3" /><text class="pod-t" x="116" y="80">Pod</text>
  <rect class="pod" x="152" y="70" width="56" height="20" rx="3" /><text class="pod-t" x="180" y="80">Pod</text>
  <text class="note" x="14" y="122">新しい Pod を置かないようにする</text>
  <text class="note sub" x="14" y="140">kubectl drain は cordon、Karpenter は taint</text>
  <path class="step" d="M238,69 H258" marker-end="url(#dr-arrow)" />

  <!-- 2. eviction する -->
  <rect class="card" x="262" y="0" width="236" height="156" rx="10" />
  <text class="num" x="276" y="20">2</text>
  <text class="title" x="292" y="20">Pod を eviction する</text>
  <rect class="node" x="276" y="36" width="92" height="66" rx="6" />
  <text class="node-t" x="286" y="50">古い Node</text>
  <rect class="pod gone" x="286" y="62" width="72" height="16" rx="3" />
  <rect class="pod" x="286" y="82" width="72" height="16" rx="3" /><text class="pod-t" x="322" y="90">Pod</text>
  <rect class="node" x="396" y="36" width="92" height="66" rx="6" />
  <text class="node-t" x="406" y="50">ほかの Node</text>
  <rect class="pod" x="406" y="62" width="72" height="16" rx="3" /><text class="pod-t" x="442" y="70">Pod</text>
  <path class="move" d="M360,70 H402" marker-end="url(#dr-arrow)" />
  <text class="note" x="276" y="122">PDB を守って 1 つずつ eviction する</text>
  <text class="note sub" x="276" y="140">Deployment の Pod は作り直される</text>
  <path class="step" d="M500,69 H520" marker-end="url(#dr-arrow)" />

  <!-- 3. 止める -->
  <rect class="card" x="524" y="0" width="236" height="156" rx="10" />
  <text class="num" x="538" y="20">3</text>
  <text class="title" x="554" y="20">Node を止める</text>
  <rect class="node off" x="538" y="36" width="208" height="66" rx="6" />
  <text class="node-t gray" x="548" y="50">Node</text>
  <text class="empty" x="642" y="80">空になった</text>
  <text class="note" x="538" y="122">Pod がいなくなったら止める</text>
  <text class="note sub" x="538" y="140">Auto Mode なら EC2 のインスタンスを消す</text>

  <!-- Pod の止まり方 -->
  <rect class="panel" x="0" y="172" width="370" height="128" rx="10" />
  <text class="head" x="14" y="188">Pod の止まり方</text>
  <line class="tick" x1="24" y1="214" x2="24" y2="250" />
  <text class="sig" x="24" y="206">SIGTERM</text>
  <rect class="grace" x="24" y="219" width="276" height="26" rx="4" />
  <text class="grace-t" x="162" y="232">後片付けをして終わる</text>
  <line class="tick red" x1="300" y1="214" x2="300" y2="250" />
  <text class="sig red" x="300" y="206">SIGKILL</text>
  <text class="note" x="14" y="268"><tspan class="mono">terminationGracePeriodSeconds</tspan> (既定 30 秒)</text>
  <text class="note sub" x="14" y="286">処理中のジョブは、この時間の中で終わらせる</text>

  <!-- Auto Mode で起きるとき -->
  <rect class="panel" x="390" y="172" width="370" height="128" rx="10" />
  <text class="head" x="404" y="190">Auto Mode が自動で drain するとき</text>
  <text class="kw" x="404" y="220">consolidation</text>
  <text class="note" x="524" y="220">空いた Node をまとめる</text>
  <text class="kw" x="404" y="248">drift</text>
  <text class="note" x="524" y="248">NodePool・NodeClass が変わった</text>
  <text class="kw" x="404" y="276">expireAfter</text>
  <text class="note" x="524" y="276">期限切れ (既定 14 日、最長 21 日)</text>
</svg>

<small class="dr-note">Fargate でも、OS にパッチを当てるときに Pod を eviction していた (PDB は守る)。Auto Mode では Node が<em>最長 21 日で入れ替わる</em>ので、eviction は日常的に起きる</small>

<div class="refs">

参考: [Safely Drain a Node](https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/) / [Pod Lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) / [Create a Node Pool for EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html) / [Set actions for AWS Fargate OS patching events](https://docs.aws.amazon.com/eks/latest/userguide/fargate-pod-patching.html)

</div>

<Link to="node-replace" class="back-link">← 本編に戻る</Link>

<style>
.dr-fig { display: block; width: 100%; max-height: 18.5rem; margin-top: 0.25rem; color: var(--theme-text); }
.dr-fig .card { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.dr-fig .panel { fill: var(--theme-gray-50); stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1; }
.dr-fig .num { fill: var(--theme-red); font-size: 15px; font-weight: 700; dominant-baseline: central; }
.dr-fig .title { fill: var(--theme-navy); font-size: 13px; font-weight: 700; dominant-baseline: central; }
.dr-fig .node { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.dr-fig .node.off { fill: #fff; stroke: var(--theme-gray-500); stroke-dasharray: 5 3; }
.dr-fig .node-t { fill: var(--theme-navy); font-size: 10px; font-weight: 700; dominant-baseline: central; }
.dr-fig .node-t.gray { fill: var(--theme-gray-500); }
.dr-fig .tag { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.2; }
.dr-fig .tag-t { fill: var(--theme-red); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dr-fig .pod { fill: var(--theme-red); }
.dr-fig .pod.gone { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.2; stroke-dasharray: 3 2; }
.dr-fig .pod-t { fill: #fff; font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dr-fig .empty { fill: var(--theme-gray-500); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.dr-fig .move { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.dr-fig .step { fill: none; stroke: var(--theme-gray-500); stroke-width: 2; }
.dr-fig .note { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.dr-fig .note.sub { fill: var(--theme-muted); font-size: 10px; }
.dr-fig .mono { fill: var(--theme-navy); font-family: monospace; font-weight: 700; }
.dr-fig .head { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.dr-fig .tick { stroke: var(--theme-navy); stroke-width: 2; }
.dr-fig .tick.red { stroke: var(--theme-red); }
.dr-fig .sig { fill: var(--theme-navy); font-size: 10px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.dr-fig .sig.red { fill: var(--theme-red); }
.dr-fig .grace { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.2; }
.dr-fig .grace-t { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dr-fig .kw { fill: var(--theme-red); font-size: 11px; font-weight: 700; font-family: monospace; dominant-baseline: central; }
.dr-note { display: block; color: var(--theme-muted); font-size: var(--theme-font-size-caption); line-height: 1.5; }
</style>

---
title: PDB とは
# drain とは、本編の Node の入れ替えで Pod はどう動く? からリンクする
routeAlias: pdb
---

PodDisruptionBudget。*eviction するとき*に「最低いくつは動かしておく」を決める約束

<div class="pdb">
<div class="code-sm">

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api
spec:
  minAvailable: 1   # 最低 1 つは動かしておく
  selector:
    matchLabels:
      app: api      # 対象の Pod
```

<p class="pdb-sub">ほかのリソースと同じく API サーバーに渡し、etcd に保存される</p>

<div class="pdb-one">
<p class="pdb-one-h">replicas 1 だと、<em>minAvailable: 1 でも 1 つも残せない</em></p>
<p class="pdb-one-b">1 つしかない Pod は eviction できず、Node の入れ替えが止まる。猶予の 24 時間が過ぎると強制的に消されるので、Pod が 0 個の時間はなくならない。必ず 1 つ残すには replicas 2 以上が要る</p>
</div>

</div>
<div>

<svg class="pdb-fig" viewBox="0 0 400 290" role="img" aria-label="PDB の効き方。drain や Karpenter は Pod を消す代わりに、API サーバーにeviction してよいかを尋ねる (Eviction API)。API サーバーは PDB を見て、 eviction しても最低数が残るならeviction する。残らないなら断り (429)、尋ねた側は少し待ってからもう一度尋ねる">
  <defs>
    <marker id="pdb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <g v-click>
    <rect class="actor" x="4" y="4" width="140" height="62" rx="8" />
    <text class="t-actor" x="74" y="26">drain・Karpenter</text>
    <text class="t-sub" x="74" y="48">Pod を eviction したい</text>
    <path class="ask" d="M146,40 H252" marker-end="url(#pdb-arrow)" />
    <text class="t-ask" x="200" y="26">eviction していい?</text>
    <rect class="api" x="256" y="4" width="140" height="62" rx="8" />
    <text class="t-api" x="326" y="26">API サーバー</text>
    <text class="t-sub" x="326" y="48">PDB を見て決める</text>
  </g>

  <g v-click>
    <path class="branch" d="M326,68 V96 H100 V114" marker-end="url(#pdb-arrow)" />
    <path class="branch" d="M326,96 H300 V114" marker-end="url(#pdb-arrow)" />
    <rect class="ok" x="4" y="118" width="192" height="76" rx="8" />
    <text class="t-ok" x="100" y="138">最低数が残る</text>
    <text class="t-res" x="100" y="164">eviction する</text>
    <rect class="ng" x="204" y="118" width="192" height="76" rx="8" />
    <text class="t-ng" x="300" y="138">最低数を割る</text>
    <text class="t-res ng" x="300" y="164">断る (429)</text>
    <text class="t-sub" x="300" y="184">尋ねた側があとで再挑戦</text>
  </g>

  <g v-click>
    <text class="t-head" x="4" y="222">効くのは eviction のときだけ</text>
    <text class="t-yes" x="4" y="248">効く</text>
    <text class="t-item" x="52" y="248">drain、Auto Mode の Node の入れ替え</text>
    <text class="t-no" x="4" y="274">効かない</text>
    <text class="t-item" x="72" y="274">Node の故障、Pod を直接消す、デプロイ</text>
  </g>
</svg>

</div>
</div>

<div class="refs">

参考: [Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) / [API-initiated Eviction](https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/)

</div>

<Link to="evict-config" class="back-link">← 本編に戻る</Link>

<style>
.pdb {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  font-size: var(--theme-font-size-body);
}
.slidev-layout .pdb-sub { margin: 0.5rem 0 0; color: var(--theme-muted); font-size: var(--theme-font-size-caption); }
.pdb-one { margin-top: 0.8rem; padding: 0.5rem 0.8rem; border: 2px solid var(--theme-red); border-radius: 10px; background: var(--theme-red-50); }
.slidev-layout .pdb-one-h { margin: 0; font-size: var(--theme-font-size-caption); font-weight: 700; }
.slidev-layout .pdb-one-b { margin: 0.25rem 0 0; color: var(--theme-gray-700); font-size: var(--theme-font-size-caption); line-height: 1.5; }
.pdb-fig { display: block; width: 100%; max-height: 18rem; color: var(--theme-text); }
.pdb-fig .actor { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.pdb-fig .api { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.pdb-fig .t-actor, .pdb-fig .t-api { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.pdb-fig .t-sub { fill: var(--theme-muted); font-size: 12px; text-anchor: middle; dominant-baseline: central; }
.pdb-fig .ask { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.pdb-fig .t-ask { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.pdb-fig .branch { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.pdb-fig .ok { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.pdb-fig .ng { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.pdb-fig .t-ok { fill: var(--theme-navy); font-size: 13px; text-anchor: middle; dominant-baseline: central; }
.pdb-fig .t-ng { fill: var(--theme-red); font-size: 13px; text-anchor: middle; dominant-baseline: central; }
.pdb-fig .t-res { fill: var(--theme-navy); font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.pdb-fig .t-res.ng { fill: var(--theme-red); }
.pdb-fig .t-head { fill: currentColor; font-size: 14px; font-weight: 700; dominant-baseline: central; }
.pdb-fig .t-yes { fill: var(--theme-navy); font-size: 13px; font-weight: 700; dominant-baseline: central; }
.pdb-fig .t-no { fill: var(--theme-red); font-size: 13px; font-weight: 700; dominant-baseline: central; }
.pdb-fig .t-item { fill: var(--theme-gray-700); font-size: 13px; dominant-baseline: central; }
</style>

---
title: do-not-disrupt の効き方
# 本編の 1. 入れ替わり からリンクする
routeAlias: do-not-disrupt
---

向いているのは*レプリカを 1 つしか動かせず、止めたくない Pod*。止まるのは*まとめるとき*だけ

<svg class="dnd-fig" viewBox="0 0 760 296" role="img" aria-label="do-not-disrupt が向いているのは、レプリカを 1 つしか動かせず、止めたくない Pod (例: 定期実行の Pod)。do-not-disrupt を付けた Pod がいる Node の入れ替え。consolidation (空いた Node をまとめる) は止まり、空いた Node が残ってその分のコストがかかる。drift (NodePool・NodeClass・AMI が変わった) は止まらず、猶予の 24 時間まで待つので、脆弱性の修正を含む新しい AMI への入れ替えが最大 24 時間遅れる。expireAfter (既定 14 日) も止まらず、猶予の 24 時間まで待ってから消す。最長 21 日で、PDB も待たずに消される。24 時間は NodeClaim の terminationGracePeriod の既定値">
  <!-- 列の見出し -->
  <text class="col" x="14" y="14">入れ替えのきっかけ</text>
  <text class="col" x="345" y="14" text-anchor="middle">止まるか</text>
  <text class="col" x="474" y="14">副作用</text>

  <!-- 1 行目: consolidation -->
  <rect class="row is-hit" x="0" y="30" width="760" height="62" rx="8" />
  <text class="kw" x="14" y="52">consolidation</text>
  <text class="sub" x="14" y="74">空いた Node をまとめる</text>
  <rect class="chip is-stop" x="250" y="48" width="190" height="26" rx="13" />
  <text class="chip-t is-stop" x="345" y="61">止まる</text>
  <text class="eff" x="474" y="52">空いた Node が残る</text>
  <text class="sub" x="474" y="74">その分のコストがかかる</text>

  <!-- 2 行目: drift -->
  <rect class="row" x="0" y="100" width="760" height="62" rx="8" />
  <text class="kw" x="14" y="122">drift</text>
  <text class="sub" x="14" y="144">NodePool・NodeClass・AMI が変わった</text>
  <rect class="chip" x="250" y="118" width="190" height="26" rx="13" />
  <text class="chip-t" x="345" y="131">24 時間まで待つだけ</text>
  <text class="eff" x="474" y="122">新しい AMI への入れ替えが遅れる</text>
  <text class="sub" x="474" y="144">脆弱性の修正も最大 24 時間遅れる</text>

  <!-- 3 行目: expireAfter -->
  <rect class="row" x="0" y="170" width="760" height="62" rx="8" />
  <text class="kw" x="14" y="192">expireAfter</text>
  <text class="sub" x="14" y="214">期限切れ (既定 14 日)</text>
  <rect class="chip" x="250" y="188" width="190" height="26" rx="13" />
  <text class="chip-t" x="345" y="201">24 時間まで待つだけ</text>
  <text class="eff" x="474" y="192">長い処理でも最後は切られる</text>
  <text class="sub" x="474" y="214">最長 21 日で、PDB も待たずに消される</text>

  <!-- 付け方 -->
  <text class="sub" x="14" y="258">例: 定期実行 (cron) の Pod。2 つ動くと同じタスクが二重に走るので 1 つにしている。1 つでは PDB で守れない</text>
  <text class="sub" x="14" y="282">付け方: Pod の annotations に <tspan class="mono">karpenter.sh/do-not-disrupt: "true"</tspan>。24 時間は NodeClaim の <tspan class="mono">terminationGracePeriod</tspan> の既定値</text>
</svg>

<div class="refs">

参考: [Disruption](https://karpenter.sh/docs/concepts/disruption/) / [Create a Node Pool for EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/create-node-pool.html) / [Updating the Kubernetes version of an EKS Auto Mode cluster](https://docs.aws.amazon.com/eks/latest/userguide/auto-upgrade.html)

</div>

<Link to="evict-config" class="back-link">← 本編に戻る</Link>

<style>
.dnd-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.5rem; color: var(--theme-text); }
.dnd-fig .col { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.dnd-fig .row { fill: #fff; stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1.2; }
.dnd-fig .row.is-hit { fill: var(--theme-red-50); stroke: var(--theme-red); }
.dnd-fig .kw { fill: var(--theme-navy); font-size: 15px; font-weight: 700; dominant-baseline: central; }
.dnd-fig .eff { fill: var(--theme-text); font-size: 13px; font-weight: 700; dominant-baseline: central; }
.dnd-fig .sub { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.dnd-fig .mono { fill: var(--theme-navy); font-family: monospace; font-weight: 700; }
.dnd-fig .chip { fill: var(--theme-gray-100); stroke: var(--theme-gray-500); stroke-width: 1.2; }
.dnd-fig .chip.is-stop { fill: var(--theme-red); stroke: var(--theme-red); }
.dnd-fig .chip-t { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dnd-fig .chip-t.is-stop { fill: #fff; }
</style>
---
title: Fargate で NetworkPolicy が効かない理由
# 本編のセキュリティの要件からリンクする
routeAlias: np-fargate
---

NetworkPolicy は*ルールを書いた紙*。止めるのは*Node でそれを読む係*で、Fargate にはその係を置けない

<svg class="npf-fig" viewBox="0 0 760 290" role="img" aria-label="NetworkPolicy を apply しても、API サーバーが etcd に保存するだけで、Kubernetes 本体は通信を止めない。止めるのは Node でルールを読むネットワークの係。EC2 の Node では、VPC CNI の DaemonSet が Node ごとに 1 つ置く aws-node の Pod の中の Agent が eBPF で通信を止める。Fargate は Pod ごとに AWS が用意した VM で動き、DaemonSet を置けないので Agent がいない。ルールを書いても素通りになる。Auto Mode では、AWS が Node に組み込んだネットワークの機能が止める。ConfigMap で有効にする">
  <defs>
    <marker id="npf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- 上: 紙を保存するだけ -->
  <rect class="paper" x="150" y="8" width="150" height="44" rx="4" />
  <text class="t-paper" x="225" y="24">NetworkPolicy</text>
  <text class="t-sub" x="225" y="42">ルールを書いた紙</text>
  <path class="arrow" d="M300,30 L388,30" marker-end="url(#npf-arrow)" />
  <text class="t-arrow" x="344" y="22">apply</text>
  <rect class="api" x="390" y="8" width="220" height="44" rx="8" />
  <text class="t-api" x="500" y="24">API サーバー → etcd</text>
  <text class="t-sub" x="500" y="42">保存するだけ。本体は止めない</text>
  <path class="read" d="M500,52 V80 M126,80 H634" />
  <path class="read" d="M126,80 V98" marker-end="url(#npf-arrow)" />
  <path class="read" d="M380,80 V98" marker-end="url(#npf-arrow)" />
  <path class="read" d="M634,80 V98" marker-end="url(#npf-arrow)" />
  <text class="t-read" x="300" y="70">Node でルールを読んで止める係が要る</text>

  <!-- EC2 の Node + VPC CNI -->
  <text class="t-head" x="126" y="114">EC2 の Node (今までの EKS)</text>
  <rect class="node" x="8" y="124" width="236" height="120" rx="10" />
  <rect class="pod" x="24" y="140" width="64" height="36" rx="6" />
  <text class="t-pod" x="56" y="158">Pod</text>
  <rect class="agent" x="104" y="134" width="128" height="98" rx="8" />
  <text class="t-agent" x="168" y="150">aws-node の Pod</text>
  <text class="t-sub" x="168" y="168">DaemonSet が</text>
  <text class="t-sub" x="168" y="182">Node ごとに 1 つ置く</text>
  <text class="t-agent hot" x="168" y="202">Agent が</text>
  <text class="t-agent hot" x="168" y="220">eBPF で止める</text>
  <text class="t-res hot" x="126" y="268">止まる</text>

  <!-- Fargate -->
  <g v-click>
    <text class="t-head" x="380" y="114">Fargate</text>
    <rect class="vm" x="262" y="124" width="236" height="120" rx="10" />
    <text class="t-vm" x="276" y="234">AWS が Pod ごとに用意する VM</text>
    <rect class="pod" x="278" y="140" width="64" height="36" rx="6" />
    <text class="t-pod" x="310" y="158">Pod</text>
    <rect class="empty" x="358" y="134" width="128" height="80" rx="8" />
    <text class="t-empty" x="422" y="160">係を置けない</text>
    <text class="t-sub" x="422" y="182">DaemonSet が</text>
    <text class="t-sub" x="422" y="198">動かない</text>
    <text class="t-res" x="380" y="268">書いても素通り</text>
  </g>

  <!-- Auto Mode -->
  <g v-click>
    <text class="t-head" x="634" y="114">Auto Mode</text>
    <rect class="node" x="516" y="124" width="236" height="120" rx="10" />
    <rect class="pod" x="532" y="140" width="64" height="36" rx="6" />
    <text class="t-pod" x="564" y="158">Pod</text>
    <rect class="builtin" x="612" y="134" width="128" height="98" rx="8" />
    <text class="t-agent" x="676" y="152">AWS が組み込んだ</text>
    <text class="t-agent" x="676" y="170">ネットワーク機能</text>
    <text class="t-agent hot" x="676" y="196">ConfigMap で</text>
    <text class="t-agent hot" x="676" y="214">有効にすると止める</text>
    <text class="t-res hot" x="634" y="268">止まる</text>
  </g>
</svg>

<div class="refs">

参考: [Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) / [Limit Pod traffic with Kubernetes network policies](https://docs.aws.amazon.com/eks/latest/userguide/cni-network-policy.html) / [Learn about VPC Networking and Load Balancing in EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html)

</div>

<Link to="pod-isolation" class="back-link">← 本編に戻る</Link>

<style>
.npf-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.5rem; color: var(--theme-text); }
.npf-fig rect.paper { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.npf-fig rect.api { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.npf-fig rect.node { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
/* Fargate の VM は AWS 側なので点線 */
.npf-fig rect.vm { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 5 3; }
.npf-fig rect.pod { fill: var(--theme-red); }
.npf-fig rect.agent { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; }
.npf-fig rect.builtin { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 5 3; }
.npf-fig rect.empty { fill: #fff; stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1.5; stroke-dasharray: 4 3; }
.npf-fig path.arrow { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.npf-fig path.read { fill: none; stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1.5; stroke-dasharray: 4 3; }
.npf-fig .t-paper { fill: var(--theme-navy); font-size: 13px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-api { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-sub { fill: var(--theme-gray-700); font-size: 10.5px; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-arrow { fill: var(--theme-gray-700); font-size: 10.5px; font-family: monospace; text-anchor: middle; }
.npf-fig .t-read { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; text-anchor: middle; }
.npf-fig .t-head { fill: var(--theme-navy); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-pod { fill: #fff; font-size: 12.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-agent { fill: var(--theme-navy); font-size: 11.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-agent.hot { fill: var(--theme-red); }
.npf-fig .t-vm { fill: var(--theme-gray-700); font-size: 10.5px; dominant-baseline: central; }
.npf-fig .t-empty { fill: var(--theme-gray-500); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-res { fill: var(--theme-gray-500); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.npf-fig .t-res.hot { fill: var(--theme-red); }
</style>

---
layout: section
title: Appendix 3
toc: Fargate
tocLevel: 2
---

# Fargate

---
title: Fargate でできないことの用語
# Fargate とは のスライドからリンクする
routeAlias: fargate-terms
---

<div class="ft-grid">
  <div class="ft-card">
    <div class="ft-head">
      <svg class="ft-ico" viewBox="0 0 40 40" role="img" aria-label="Node ごとに Pod が 1 つずつ"><rect class="i-node" x="2" y="8" width="10" height="24" rx="2" /><rect class="i-node" x="15" y="8" width="10" height="24" rx="2" /><rect class="i-node" x="28" y="8" width="10" height="24" rx="2" /><rect class="i-pod" x="4" y="22" width="6" height="7" rx="1" /><rect class="i-pod" x="17" y="22" width="6" height="7" rx="1" /><rect class="i-pod" x="30" y="22" width="6" height="7" rx="1" /></svg>
      <span class="ft-term">DaemonSet</span>
    </div>
    <p class="ft-desc">全部の Node に Pod を 1 つずつ置く Kubernetes 標準の仕組み。ログ収集・監視・kube-proxy などに使う</p>
    <div class="ft-verdict"><span class="ft-badge">Fargate</span>1 Pod = 1 Node なので使えない。サイドカーで代わりにする</div>
    <div class="ft-links"><Link to="daemonset-vs-sidecar">使い分け →</Link> <Link to="workloads">ワークロードの種類 →</Link></div>
  </div>
  <div class="ft-card">
    <div class="ft-head">
      <svg class="ft-ico" viewBox="0 0 40 40" role="img" aria-label="EC2 に付けるディスク"><rect class="i-node" x="2" y="10" width="16" height="20" rx="2" /><line class="i-line" x1="18" y1="20" x2="24" y2="20" /><path class="i-disk" d="M24,12 v16 a7,3 0 0 0 14,0 v-16" /><ellipse class="i-disk" cx="31" cy="12" rx="7" ry="3" /></svg>
      <span class="ft-term">EBS</span>
    </div>
    <p class="ft-desc">EC2 に付けるディスク (Elastic Block Store)。Pod のデータを残すのに使う</p>
    <div class="ft-verdict"><span class="ft-badge">Fargate</span>付けられない。EFS なら使える</div>
    <div class="ft-links"><Link to="ebs-vs-efs">EFS との違い →</Link></div>
  </div>
  <div class="ft-card">
    <div class="ft-head">
      <svg class="ft-ico" viewBox="0 0 40 40" role="img" aria-label="計算用のプロセッサ"><rect class="i-chip" x="9" y="9" width="22" height="22" rx="3" /><rect class="i-core" x="15" y="15" width="10" height="10" rx="1" /><path class="i-line" d="M14,4 v5 M20,4 v5 M26,4 v5 M14,31 v5 M20,31 v5 M26,31 v5 M4,14 h5 M4,20 h5 M4,26 h5 M31,14 h5 M31,20 h5 M31,26 h5" /></svg>
      <span class="ft-term">GPU</span>
    </div>
    <p class="ft-desc">画像処理や機械学習の計算が得意なプロセッサ</p>
    <div class="ft-verdict"><span class="ft-badge">Fargate</span>GPU 付きの構成がない</div>
  </div>
  <div class="ft-card">
    <div class="ft-head">
      <svg class="ft-ico" viewBox="0 0 40 40" role="img" aria-label="Node に深く触れるコンテナ"><rect class="i-node" x="2" y="4" width="36" height="32" rx="3" /><rect class="i-pod" x="10" y="12" width="20" height="16" rx="2" /><path class="i-out" d="M30,20 h6 M20,28 v6" /></svg>
      <span class="ft-term">特権コンテナ</span>
    </div>
    <p class="ft-desc">Node の機能にほぼ制限なく触れるコンテナ。ネットワークやデバイスを操作するツールが使う</p>
    <div class="ft-verdict"><span class="ft-badge">Fargate</span>使えない</div>
  </div>
  <div class="ft-card">
    <div class="ft-head">
      <svg class="ft-ico" viewBox="0 0 40 40" role="img" aria-label="空いている EC2 を安く使う"><path class="i-tag" d="M4,8 h16 l14,12 l-14,12 h-16 z" /><circle class="i-hole" cx="11" cy="20" r="3" /></svg>
      <span class="ft-term">Spot</span>
    </div>
    <p class="ft-desc">空いている EC2 を安く使う仕組み。AWS の都合で止められることがある</p>
    <div class="ft-verdict"><span class="ft-badge">Fargate</span>EKS の Fargate では使えない</div>
  </div>
  <div class="ft-card">
    <div class="ft-head">
      <svg class="ft-ico" viewBox="0 0 40 40" role="img" aria-label="Arm のプロセッサ"><rect class="i-chip" x="9" y="9" width="22" height="22" rx="3" /><path class="i-line" d="M14,4 v5 M20,4 v5 M26,4 v5 M14,31 v5 M20,31 v5 M26,31 v5 M4,14 h5 M4,20 h5 M4,26 h5 M31,14 h5 M31,20 h5 M31,26 h5" /><text class="i-txt" x="20" y="20">Arm</text></svg>
      <span class="ft-term">Arm (Graviton)</span>
    </div>
    <p class="ft-desc">AWS が作った Arm のプロセッサ。x86 より安く済むことが多い</p>
    <div class="ft-verdict"><span class="ft-badge">Fargate</span>x86 だけ</div>
  </div>
</div>

<div class="refs">

参考: [Simplify compute management with AWS Fargate](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html)

</div>

<Link to="fargate" class="back-link">← Fargate とはに戻る</Link>

<style>
.ft-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.8rem; margin-top: 0.5rem; }
.ft-card { display: flex; flex-direction: column; gap: 0.4rem; padding: 0.7rem 0.8rem; border: 1px solid var(--theme-gray-300); border-radius: 8px; background: #fff; }
.ft-head { display: flex; align-items: center; gap: 0.5rem; }
.ft-ico { flex: none; width: 2.4rem; height: 2.4rem; }
.ft-ico rect.i-node { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.ft-ico rect.i-pod { fill: var(--theme-red); }
.ft-ico rect.i-chip { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 2; }
.ft-ico rect.i-core { fill: var(--theme-navy); }
.ft-ico .i-line { fill: none; stroke: var(--theme-navy); stroke-width: 2; }
.ft-ico .i-out { fill: none; stroke: var(--theme-red); stroke-width: 2.5; stroke-linecap: round; }
.ft-ico .i-disk { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.ft-ico path.i-tag { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; stroke-linejoin: round; }
.ft-ico circle.i-hole { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; }
.ft-ico .i-txt { fill: var(--theme-navy); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ft-term { color: var(--theme-red); font-size: 1.05rem; font-weight: 700; }
.ft-desc { margin: 0 !important; color: var(--theme-gray-700); font-size: 0.7rem; line-height: 1.5; }
.ft-verdict { margin-top: auto; padding: 0.3rem 0.45rem; border: 1px dashed var(--theme-gray-500); border-radius: 6px; color: var(--theme-text); font-size: 0.7rem; font-weight: 700; line-height: 1.45; }
.ft-badge { display: inline-block; margin-right: 0.4rem; padding: 0 0.4rem; border-radius: 4px; background: var(--theme-navy); color: #fff; font-size: 0.6rem; }
.ft-links { font-size: 0.65rem; line-height: 1.2; }
.ft-links a { font-size: inherit; }
</style>

---
title: 設定の制約 (Fargate 用の作りのつらさ)
# 移行前の構成と課題 の ③ からリンクする
routeAlias: fargate-config
---

Kubernetes の標準のやり方が使えず、*Fargate のためだけの作り*を覚えて保つことになる

<svg class="cfg-fig" viewBox="0 0 760 266" role="img" aria-label="Fargate の Pod の図。クリックごとに、Pod を選ぶ Fargate プロファイル、組み込みの Fluent Bit によるログ、Pod の中のサイドカーの監視、の Fargate 専用の作りが Pod に重なり、最後に世の中の手順が使えないことが付く">
  <!-- 1. Fargate プロファイル。Pod の外側に重ねる -->
  <g v-click="1">
    <rect class="profile" x="282" y="4" width="196" height="256" rx="10" />
    <text class="profile-label" x="380" y="22">Fargate プロファイル</text>
    <rect class="callout" x="4" y="4" width="264" height="120" rx="8" />
    <text class="co-title" x="16" y="26">Fargate プロファイルの管理</text>
    <text class="co-body" x="16" y="48">動かす Pod を書いておく</text>
    <text class="co-body" x="16" y="65">合わない Pod は Pending のまま</text>
    <text class="co-body" x="16" y="82">アプリ × 環境ごとに増え、上限を引き上げた</text>
    <text class="co-body" x="16" y="99">作ったあとは変更できず、作り直す</text>
    <line class="link" x1="268" y1="64" x2="282" y2="64" />
    <circle class="dot" cx="282" cy="64" r="3" />
  </g>
  <!-- いつもある Pod と、Pod ごとの VM -->
  <rect class="vm" x="296" y="34" width="168" height="216" rx="8" />
  <text class="vm-label" x="380" y="50">Pod ごとの VM</text>
  <rect class="pod-frame" x="306" y="60" width="148" height="110" rx="8" />
  <text class="pod-frame-label" x="380" y="74">Pod</text>
  <rect class="app" x="316" y="84" width="128" height="34" rx="5" />
  <text class="app-label" x="380" y="101">アプリ</text>
  <!-- 2. ログ。VM に組み込まれた Fluent Bit -->
  <g v-click="2">
    <rect class="fluent" x="306" y="184" width="148" height="54" rx="6" />
    <text class="fluent-label" x="380" y="205">組み込みの</text>
    <text class="fluent-label" x="380" y="223">Fluent Bit</text>
    <rect class="callout" x="4" y="140" width="264" height="122" rx="8" />
    <text class="co-title" x="16" y="162">ログが Fargate 専用</text>
    <text class="co-body" x="16" y="184">組み込みの Fluent Bit を、</text>
    <text class="co-body" x="16" y="201">専用の ConfigMap で設定する</text>
    <text class="co-body" x="16" y="218">書けるのは Filter・Output・Parser だけ</text>
    <text class="co-body" x="16" y="235">使えるプラグインも限られる</text>
    <text class="co-body" x="16" y="252">設定の変更は、新しい Pod にしか効かない</text>
    <line class="link" x1="268" y1="211" x2="306" y2="211" />
    <circle class="dot" cx="306" cy="211" r="3" />
  </g>
  <!-- 3. 監視。アプリと同じ Pod の中にサイドカーで入れる -->
  <g v-click="3">
    <rect class="sidecar" x="316" y="126" width="128" height="34" rx="5" />
    <text class="sidecar-label" x="380" y="143">監視 (サイドカー)</text>
    <rect class="callout" x="492" y="4" width="264" height="120" rx="8" />
    <text class="co-title" x="504" y="26">監視がサイドカー</text>
    <text class="co-body" x="504" y="48">全部のアプリのマニフェストに書き足す</text>
    <text class="co-body" x="504" y="65">Pod の数だけ動き、リソースと料金がかかる</text>
    <text class="co-body" x="504" y="82">更新は、全部のアプリの入れ直し</text>
    <line class="link" x1="492" y1="64" x2="444" y2="143" />
    <circle class="dot" cx="444" cy="143" r="3" />
  </g>
  <!-- 4. この作りの外にある、世の中の手順 -->
  <g v-click="4">
    <rect class="callout" x="492" y="140" width="264" height="122" rx="8" />
    <text class="co-title" x="504" y="162">世の中の手順が使えない</text>
    <text class="co-body" x="504" y="184">Helm チャートの多くは</text>
    <text class="co-body" x="504" y="201">DaemonSet などが前提</text>
    <text class="co-body" x="504" y="218">LB のターゲットは ip だけ</text>
    <text class="co-body" x="504" y="235">IMDS も使えない</text>
    <line class="link" x1="492" y1="200" x2="464" y2="200" />
    <circle class="dot" cx="464" cy="200" r="3" />
  </g>
</svg>

<div v-click="5" class="cfg-after">

Auto Mode なら Node がある普通の構成になり、ログも監視も *DaemonSet の標準のやり方*に戻せる

<small class="cfg-link"><Link to="log-path">移行後のログの通り道 →</Link></small>

</div>

<Link to="before-migration" class="back-link">← 移行前の構成と課題に戻る</Link>

<div class="refs">

参考: [Define which Pods use AWS Fargate when launched](https://docs.aws.amazon.com/eks/latest/userguide/fargate-profile.html) / [Start AWS Fargate logging for your cluster](https://docs.aws.amazon.com/eks/latest/userguide/fargate-logging.html)

</div>

<style>
.cfg-fig { display: block; width: 100%; max-height: 18rem; margin-top: 0.5rem; color: var(--theme-text); }
/* Fargate プロファイルは Pod を選ぶ設定。VM と見分けるため、紺の太い点線にする */
.cfg-fig rect.profile { fill: none; stroke: var(--theme-navy); stroke-width: 2; stroke-dasharray: 8 5; }
.cfg-fig .profile-label { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; }
/* Pod ごとの VM は AWS 側なので、グレーの点線 */
.cfg-fig rect.vm { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 5 3; }
.cfg-fig .vm-label { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; }
.cfg-fig rect.pod-frame { fill: #fff; stroke: var(--theme-red); stroke-width: 1.5; }
.cfg-fig .pod-frame-label { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; }
.cfg-fig rect.app { fill: var(--theme-red); }
.cfg-fig .app-label { fill: #fff; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.cfg-fig rect.sidecar { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); }
.cfg-fig .sidecar-label { fill: var(--theme-gray-700); font-size: 12px; text-anchor: middle; dominant-baseline: central; }
/* 組み込みの Fluent Bit も AWS 側なので点線 */
.cfg-fig rect.fluent { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-dasharray: 5 3; }
.cfg-fig .fluent-label { fill: var(--theme-gray-700); font-size: 12px; text-anchor: middle; }
.cfg-fig rect.callout { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.cfg-fig .co-title { fill: var(--theme-red); font-size: 14px; font-weight: 700; }
.cfg-fig .co-body { fill: currentColor; font-size: 12px; }
.cfg-fig line.link { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.cfg-fig circle.dot { fill: var(--theme-gray-500); }
.cfg-after { margin-top: 0.5rem; }
.slidev-layout .cfg-after p { margin: 0; }
.cfg-link { display: block; margin-top: 0.2rem; font-size: var(--theme-font-size-caption); }
</style>

---
title: 取れるログの違い (Fargate と Auto Mode)
# 本編の移行で新たに考えることの 2 からリンクする
routeAlias: node-logs
---

Node に SSH・SSM で入れないのはどちらも同じ。Auto Mode では *Node のログ*が取れるようになる

<table class="nl-table">
  <thead>
    <tr><th></th><th>Fargate</th><th class="is-am">Auto Mode</th></tr>
  </thead>
  <tbody>
    <tr>
      <th>Node のログ<small>kubelet・containerd・CoreDNS など</small></th>
      <td class="is-no">見えない</td>
      <td>systemd のログを集める</td>
    </tr>
    <tr>
      <th>NodeDiagnostic<small>Node のログの束を取り出す</small></th>
      <td class="is-no">使えない (エージェントが非対応)</td>
      <td>使える。iptables・dmesg なども入る</td>
    </tr>
    <tr>
      <th>パケットキャプチャ</th>
      <td class="is-no">取れない</td>
      <td>tcpdump で取り、S3 に上げる</td>
    </tr>
    <tr>
      <th>GuardDuty<small>Runtime Monitoring</small></th>
      <td class="is-no">対応していない</td>
      <td>対応している</td>
    </tr>
  </tbody>
</table>

<p class="nl-cap">Pod のログは、どちらも Fluent Bit で CloudWatch Logs に送る (<Link to="log-path">ログの通り道</Link>)</p>

<Link to="migration-todo" class="back-link">← 本編に戻る</Link>

<div class="refs">

参考: [Retrieve node logs using kubectl and Amazon S3](https://docs.aws.amazon.com/eks/latest/userguide/auto-get-logs.html) / [Troubleshoot EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-troubleshoot.html) / [Prerequisites for Amazon EKS cluster support](https://docs.aws.amazon.com/guardduty/latest/ug/prereq-runtime-monitoring-eks-support.html)

</div>

<style>
.nl-table { width: 100%; margin-top: 0.8rem; border-collapse: collapse; font-size: var(--theme-font-size-body); }
.nl-table th, .nl-table td { padding: 0.45rem 0.7rem; border-bottom: 1px solid var(--theme-gray-300, #d1d5db); text-align: left; vertical-align: top; }
.nl-table thead th { color: var(--theme-navy); font-weight: 700; border-bottom: 2px solid var(--theme-navy); }
.nl-table thead th.is-am { color: var(--theme-red); }
.nl-table tbody th { width: 24%; font-weight: 700; }
.nl-table tbody th small { display: block; color: var(--theme-muted); font-size: var(--theme-font-size-caption); font-weight: 400; }
.nl-table td { width: 38%; }
.nl-table td.is-no { color: var(--theme-gray-500); }
.slidev-layout .nl-cap { margin-top: 0.6rem; font-size: var(--theme-font-size-caption); color: var(--theme-gray-700); }
</style>

---
title: 証拠の取り方
# 本編の 2. 事故の調査: Node の証拠の取り方 のカードからリンクする
routeAlias: evidence-howto
---

3 つとも dev の Auto Mode の Node で取れた。*Node が消える前に*取り出して S3 に移す

<div class="ev-grid">
<div class="ev-card">
<b class="ev-t">Node のログと状態</b>

```yaml
apiVersion: eks.amazonaws.com/v1alpha1
kind: NodeDiagnostic
metadata:
  name: <Node の名前>
spec:
  logCapture:
    destination: <S3 の presigned URL>
```

<p class="ev-r">約 10 秒で <code>.tar.gz</code> ができる<small>kubelet・containerd・dmesg・iptables・conntrack など 94 ファイル</small></p>
</div>
<div class="ev-card">
<b class="ev-t">ディスク</b>

```bash
# Node のボリュームを調べる
aws ec2 describe-instances \
  --instance-ids <Node の ID>
# スナップショットを取る
aws ec2 create-snapshot \
  --volume-id <ボリュームの ID>
```

<p class="ev-r">root と data の 2 つとも取れた<small>EC2 の設定は変えられないが、スナップショットは取れる</small></p>
</div>
<div class="ev-card">
<b class="ev-t">メモリ</b>

```bash
# Node に特権の Pod を立てる
kubectl debug node/<Node の名前> -it \
  --profile=sysadmin \
  --image=<調査用のイメージ>
# Pod の中でメモリを書き出す
avml --compress <出力するファイル>
```

<p class="ev-r">メモリ 4 GB の Node で 16 秒、2.5 GB<small>カーネルモジュールを使う LiME は、署名がないので読み込めない</small></p>
</div>
</div>

<p class="ev-cap">AWS の手順にある amazonlinux:2023 には <code>nsenter</code> も <code>tar</code> も入っていない。事故のときに外から取ってこなくて済むよう、<em>調査用のイメージを先に作っておく</em></p>

<Link to="incident-investigation" class="back-link">← 本編に戻る</Link>

<div class="refs">

参考: [Retrieve node logs for a managed node using kubectl and S3](https://docs.aws.amazon.com/eks/latest/userguide/auto-get-logs.html) / [Debugging Kubernetes Nodes With Kubectl](https://kubernetes.io/docs/tasks/debug/debug-cluster/kubectl-node-debug/) / [AVML](https://github.com/microsoft/avml)

</div>

<style>
.ev-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.8rem; margin-top: 0.8rem; align-items: start; --slidev-code-font-size: 0.6rem; --slidev-code-line-height: 1.4; }
.ev-t { color: var(--theme-red); font-size: 0.9rem; }
.slidev-layout .ev-r { margin: 0.4rem 0 0; font-size: 0.8rem; font-weight: 700; line-height: 1.5; }
.slidev-layout .ev-r small { display: block; color: var(--theme-muted); font-size: var(--theme-font-size-caption); font-weight: 400; }
.slidev-layout .ev-cap { margin: 0.9rem 0 0; font-size: 0.8rem; line-height: 1.6; }
</style>

---
title: DaemonSet とサイドカーの使い分け
# 本編の Fargate とはと、用語集の DaemonSet の行からリンクする
routeAlias: daemonset-vs-sidecar
---

どちらもアプリを助ける補助のプログラム。*「誰のために」働くか*で選ぶ

<svg class="dsc-fig" viewBox="0 0 760 312" role="img" aria-label="DaemonSet は Node 1 台に補助の Pod を 1 つ置き、その Node の全部の Pod のために働く。数は Node の数だけで、Node のファイルやネットワークを共有できる。Node のログ収集・監視、CNI、kube-proxy に向く。サイドカーは Pod の中にアプリと同居するコンテナで、その Pod のために働く。数は Pod の数だけで、同じ Pod の localhost やボリュームを共有できる。サービスメッシュのプロキシ、アプリ専用のログ送信・認証プロキシに向く。Fargate では DaemonSet が使えないので、Node 向けの処理もサイドカーで代わりにし、その分 Pod ごとにリソースがかかる">
  <!-- DaemonSet -->
  <rect class="panel" x="6" y="6" width="366" height="256" rx="10" />
  <text class="t-title" x="20" y="26">DaemonSet</text>
  <text class="t-sub" x="358" y="26">Node 1 台に 1 つ</text>
  <rect class="node" x="20" y="42" width="166" height="96" rx="8" />
  <text class="t-node" x="30" y="56">Node</text>
  <line class="link" x1="90" y1="80" x2="108" y2="97" />
  <line class="link" x1="90" y1="114" x2="108" y2="97" />
  <rect class="pod" x="30" y="68" width="60" height="24" rx="4" />
  <text class="t-pod" x="60" y="80">app</text>
  <rect class="pod" x="30" y="102" width="60" height="24" rx="4" />
  <text class="t-pod" x="60" y="114">app</text>
  <rect class="helper" x="108" y="82" width="68" height="30" rx="4" />
  <text class="t-helper" x="142" y="97">log 収集</text>
  <rect class="node" x="196" y="42" width="166" height="96" rx="8" />
  <text class="t-node" x="206" y="56">Node</text>
  <line class="link" x1="266" y1="80" x2="284" y2="97" />
  <line class="link" x1="266" y1="114" x2="284" y2="97" />
  <rect class="pod" x="206" y="68" width="60" height="24" rx="4" />
  <text class="t-pod" x="236" y="80">app</text>
  <rect class="pod" x="206" y="102" width="60" height="24" rx="4" />
  <text class="t-pod" x="236" y="114">app</text>
  <rect class="helper" x="284" y="82" width="68" height="30" rx="4" />
  <text class="t-helper" x="318" y="97">log 収集</text>

  <rect class="lbl" x="20" y="148" width="86" height="20" rx="10" />
  <text class="t-lbl" x="63" y="158">誰のため</text>
  <text class="t-val strong" x="114" y="158">Node 全体 (その Node の全部の Pod)</text>
  <rect class="lbl" x="20" y="174" width="86" height="20" rx="10" />
  <text class="t-lbl" x="63" y="184">動く数</text>
  <text class="t-val" x="114" y="184">Node の数だけ</text>
  <rect class="lbl" x="20" y="200" width="86" height="20" rx="10" />
  <text class="t-lbl" x="63" y="210">共有できるもの</text>
  <text class="t-val" x="114" y="210">Node のファイルやネットワーク</text>
  <rect class="lbl" x="20" y="226" width="86" height="20" rx="10" />
  <text class="t-lbl" x="63" y="236">向いている例</text>
  <text class="t-val" x="114" y="236">Node のログ収集・監視、CNI、kube-proxy</text>

  <!-- サイドカー -->
  <rect class="panel" x="388" y="6" width="366" height="256" rx="10" />
  <text class="t-title" x="402" y="26">サイドカー</text>
  <text class="t-sub" x="740" y="26">Pod ごとに同居</text>
  <rect class="pod" x="404" y="42" width="106" height="96" rx="8" />
  <text class="t-pod" x="457" y="58">app</text>
  <line class="link-w" x1="457" y1="66" x2="457" y2="80" />
  <rect class="helper" x="414" y="80" width="86" height="26" rx="4" />
  <text class="t-helper" x="457" y="93">プロキシ</text>
  <text class="t-mono" x="457" y="124">localhost</text>
  <rect class="pod" x="520" y="42" width="106" height="96" rx="8" />
  <text class="t-pod" x="573" y="58">app</text>
  <line class="link-w" x1="573" y1="66" x2="573" y2="80" />
  <rect class="helper" x="530" y="80" width="86" height="26" rx="4" />
  <text class="t-helper" x="573" y="93">プロキシ</text>
  <text class="t-mono" x="573" y="124">localhost</text>
  <rect class="pod" x="636" y="42" width="106" height="96" rx="8" />
  <text class="t-pod" x="689" y="58">app</text>
  <line class="link-w" x1="689" y1="66" x2="689" y2="80" />
  <rect class="helper" x="646" y="80" width="86" height="26" rx="4" />
  <text class="t-helper" x="689" y="93">プロキシ</text>
  <text class="t-mono" x="689" y="124">localhost</text>

  <rect class="lbl" x="402" y="148" width="86" height="20" rx="10" />
  <text class="t-lbl" x="445" y="158">誰のため</text>
  <text class="t-val strong" x="496" y="158">特定の Pod (同居するアプリ)</text>
  <rect class="lbl" x="402" y="174" width="86" height="20" rx="10" />
  <text class="t-lbl" x="445" y="184">動く数</text>
  <text class="t-val" x="496" y="184">Pod の数だけ</text>
  <rect class="lbl" x="402" y="200" width="86" height="20" rx="10" />
  <text class="t-lbl" x="445" y="210">共有できるもの</text>
  <text class="t-val" x="496" y="210">同じ Pod の localhost やボリューム</text>
  <rect class="lbl" x="402" y="226" width="86" height="20" rx="10" />
  <text class="t-lbl" x="445" y="236">向いている例</text>
  <text class="t-val" x="496" y="236">サービスメッシュのプロキシ、</text>
  <text class="t-val" x="496" y="251">アプリ専用のログ送信・認証プロキシ</text>

  <text class="t-foot" x="380" y="282">Node に 1 つで足りる処理は DaemonSet、アプリと密にくっつく処理はサイドカー</text>
  <g v-click>
    <text class="t-fargate" x="380" y="303">Fargate では DaemonSet が使えないので、Node 向けの処理もサイドカーで代わりにする。その分 Pod ごとにリソースがかかる</text>
  </g>
</svg>

<div class="refs">

参考: [DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/) / [Sidecar Containers](https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/)

</div>

<span class="back-link"><Link to="how-solved">← 本編に戻る</Link> / <Link to="fargate">Fargate とはに戻る</Link> / <Link to="fargate-terms">用語集に戻る</Link></span>

<style>
.dsc-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.25rem; color: var(--theme-text); }
.dsc-fig rect.panel { fill: none; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.dsc-fig rect.node { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.dsc-fig rect.pod { fill: var(--theme-red); }
.dsc-fig rect.helper { fill: var(--theme-navy); }
.dsc-fig rect.lbl { fill: var(--theme-gray-50); stroke: var(--theme-gray-300); stroke-width: 1; }
.dsc-fig line.link { stroke: var(--theme-navy); stroke-width: 1.5; }
.dsc-fig line.link-w { stroke: #fff; stroke-width: 1.5; }
.dsc-fig .t-title { fill: var(--theme-red); font-size: 15px; font-weight: 700; dominant-baseline: central; }
.dsc-fig .t-sub { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; text-anchor: end; dominant-baseline: central; }
.dsc-fig .t-node { fill: var(--theme-navy); font-size: 10.5px; font-weight: 700; dominant-baseline: central; }
.dsc-fig .t-pod { fill: #fff; font-size: 11px; font-weight: 700; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.dsc-fig .t-helper { fill: #fff; font-size: 10.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dsc-fig .t-mono { fill: #fff; font-size: 10px; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.dsc-fig .t-lbl { fill: var(--theme-gray-700); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dsc-fig .t-val { fill: var(--theme-text); font-size: 11px; dominant-baseline: central; }
.dsc-fig .t-val.strong { fill: var(--theme-navy); font-weight: 700; }
.dsc-fig .t-foot { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.dsc-fig .t-fargate { fill: var(--theme-red); font-size: 11.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
</style>

---
title: EBS と EFS の違い
# 用語集の EBS の行からリンクする
routeAlias: ebs-vs-efs
---

EBS は 1 台の EC2 に挿す*専用ディスク* (外付け SSD)、EFS はみんなで使う*共有フォルダー* (NAS)

<svg class="stg-fig" viewBox="0 0 760 280" role="img" aria-label="EBS (Elastic Block Store) は 1 つの AZ の中で、基本は 1 台の EC2 だけにつなぐ。別の EC2 からはつなげない。速く、ローカルディスクに近い。先に決めた容量分を払う。Kubernetes では 1 つの Node の Pod が読み書きする ReadWriteOnce。DB のデータなど速さが要るものに向く。EFS (Elastic File System) はリージョン内の複数 AZ の、たくさんの EC2・Pod から同時につなげる。ネットワーク越しなので EBS よりは遅め。使った分だけ払い、容量は自動で増減する。Kubernetes では複数の Pod が同時に読み書きする ReadWriteMany。複数の Pod で共有するファイルや設定に向く">
  <!-- EBS -->
  <rect class="panel" x="6" y="6" width="366" height="268" rx="10" />
  <text class="t-title" x="20" y="26">EBS</text>
  <text class="t-full" x="58" y="26">Elastic Block Store</text>
  <text class="t-sub" x="358" y="26">専用ディスク</text>
  <rect class="zone" x="20" y="42" width="220" height="104" rx="8" />
  <text class="t-zone" x="30" y="56">AZ</text>
  <rect class="ec2" x="34" y="64" width="100" height="70" rx="6" />
  <text class="t-ec2" x="84" y="78">EC2 (Node)</text>
  <rect class="pod" x="46" y="94" width="76" height="28" rx="4" />
  <text class="t-pod" x="84" y="108">Pod</text>
  <line class="attach" x1="134" y1="99" x2="162" y2="99" />
  <path class="disk" d="M162,82 v34 a28,8 0 0 0 56,0 v-34" />
  <ellipse class="disk" cx="190" cy="82" rx="28" ry="8" />
  <text class="t-disk" x="190" y="106">EBS</text>
  <line class="ng" x1="220" y1="99" x2="262" y2="99" />
  <line class="cross" x1="244" y1="93" x2="256" y2="105" />
  <line class="cross" x1="256" y1="93" x2="244" y2="105" />
  <rect class="ec2" x="262" y="64" width="96" height="70" rx="6" />
  <text class="t-ec2" x="310" y="90">別の EC2</text>
  <text class="t-ec2-sub" x="310" y="110">つなげない</text>
  <text class="t-cap" x="189" y="164">基本は 1 台の EC2 だけ。1 つの AZ の中だけ</text>

  <rect class="lbl" x="20" y="176" width="80" height="20" rx="10" />
  <text class="t-lbl" x="60" y="186">速さ</text>
  <text class="t-val" x="108" y="186">速い (ローカルディスクに近い)</text>
  <rect class="lbl" x="20" y="200" width="80" height="20" rx="10" />
  <text class="t-lbl" x="60" y="210">容量と料金</text>
  <text class="t-val" x="108" y="210">先に決めた容量分を払う</text>
  <rect class="lbl" x="20" y="224" width="80" height="20" rx="10" />
  <text class="t-lbl" x="60" y="234">Kubernetes</text>
  <text class="t-val" x="108" y="234">1 つの Node の Pod が読み書き (ReadWriteOnce)</text>
  <rect class="lbl" x="20" y="248" width="80" height="20" rx="10" />
  <text class="t-lbl" x="60" y="258">向いている例</text>
  <text class="t-val" x="108" y="258">DB のデータ、速さが要るもの</text>

  <!-- EFS -->
  <rect class="panel" x="388" y="6" width="366" height="268" rx="10" />
  <text class="t-title" x="402" y="26">EFS</text>
  <text class="t-full" x="440" y="26">Elastic File System</text>
  <text class="t-sub" x="740" y="26">共有フォルダー</text>
  <rect class="zone" x="402" y="42" width="338" height="104" rx="8" />
  <text class="t-zone" x="410" y="138">リージョン</text>
  <rect class="zone sub" x="410" y="50" width="214" height="40" rx="6" />
  <text class="t-zone" x="418" y="70">AZ</text>
  <rect class="zone sub" x="632" y="50" width="100" height="40" rx="6" />
  <text class="t-zone" x="640" y="70">AZ</text>
  <line class="attach" x1="480" y1="83" x2="522" y2="104" />
  <line class="attach" x1="572" y1="83" x2="571" y2="100" />
  <line class="attach" x1="692" y1="83" x2="620" y2="104" />
  <rect class="pod" x="440" y="57" width="80" height="26" rx="4" />
  <text class="t-pod" x="480" y="70">Pod</text>
  <rect class="pod" x="532" y="57" width="80" height="26" rx="4" />
  <text class="t-pod" x="572" y="70">Pod</text>
  <rect class="pod" x="660" y="57" width="64" height="26" rx="4" />
  <text class="t-pod" x="692" y="70">Pod</text>
  <path class="disk" d="M501,108 v24 a70,8 0 0 0 140,0 v-24" />
  <ellipse class="disk" cx="571" cy="108" rx="70" ry="8" />
  <text class="t-disk" x="571" y="127">EFS</text>
  <text class="t-cap" x="571" y="164">たくさんの EC2・Pod から同時に。リージョン内の複数 AZ から</text>

  <rect class="lbl" x="402" y="176" width="80" height="20" rx="10" />
  <text class="t-lbl" x="442" y="186">速さ</text>
  <text class="t-val" x="490" y="186">EBS よりは遅め (ネットワーク越し)</text>
  <rect class="lbl" x="402" y="200" width="80" height="20" rx="10" />
  <text class="t-lbl" x="442" y="210">容量と料金</text>
  <text class="t-val" x="490" y="210">使った分だけ払う。容量は自動で増減</text>
  <rect class="lbl" x="402" y="224" width="80" height="20" rx="10" />
  <text class="t-lbl" x="442" y="234">Kubernetes</text>
  <text class="t-val" x="490" y="234">複数の Pod が同時に読み書き (ReadWriteMany)</text>
  <rect class="lbl" x="402" y="248" width="80" height="20" rx="10" />
  <text class="t-lbl" x="442" y="258">向いている例</text>
  <text class="t-val" x="490" y="258">複数の Pod で共有するファイルや設定</text>
</svg>

<div v-click>

*Fargate で EFS だけ使えるのは*: Fargate には EBS を挿す先の EC2 がないから

</div>

<div class="refs">

参考: [Amazon EBS](https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html) / [Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

</div>

<Link to="fargate-terms" class="back-link">← 用語集に戻る</Link>

<style>
.stg-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.25rem; color: var(--theme-text); }
.stg-fig rect.panel { fill: none; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.stg-fig rect.zone { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.2; stroke-dasharray: 5 3; }
.stg-fig rect.zone.sub { stroke: var(--theme-gray-300); }
.stg-fig rect.ec2 { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.stg-fig rect.pod { fill: var(--theme-red); }
.stg-fig rect.lbl { fill: var(--theme-gray-50); stroke: var(--theme-gray-300); stroke-width: 1; }
.stg-fig .disk { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.8; }
.stg-fig line.attach { stroke: var(--theme-navy); stroke-width: 2; }
.stg-fig line.ng { stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 3 3; }
.stg-fig line.cross { stroke: var(--theme-red); stroke-width: 2.5; stroke-linecap: round; }
.stg-fig .t-title { fill: var(--theme-navy); font-size: 15px; font-weight: 700; dominant-baseline: central; }
.stg-fig .t-full { fill: var(--theme-gray-500); font-size: 10.5px; dominant-baseline: central; }
.stg-fig .t-sub { fill: var(--theme-red); font-size: 12px; font-weight: 700; text-anchor: end; dominant-baseline: central; }
.stg-fig .t-zone { fill: var(--theme-gray-700); font-size: 10.5px; font-weight: 700; dominant-baseline: central; }
.stg-fig .t-ec2 { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.stg-fig .t-ec2-sub { fill: var(--theme-gray-700); font-size: 10.5px; text-anchor: middle; dominant-baseline: central; }
.stg-fig .t-pod { fill: #fff; font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.stg-fig .t-disk { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.stg-fig .t-cap { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.stg-fig .t-lbl { fill: var(--theme-gray-700); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.stg-fig .t-val { fill: var(--theme-text); font-size: 10.5px; dominant-baseline: central; }
</style>

---
title: バージョンアップをどこまで任せられるか
# 本編の Data Plane の選択肢からリンクする
routeAlias: dp-upgrade
---

Control Plane を上げる操作と YAML の書き換えは、どの Data Plane でも自分。*そのあとの分担*が違う

<svg class="upg-fig" viewBox="0 0 760 306" role="img" aria-label="Control Plane のマイナーバージョンを上げたあと、Node、OS のパッチ、アドオンを誰が上げるかを Data Plane ごとに並べた表。セルフマネージドノードは全部自分。マネージドノードグループは、Node と OS のパッチは更新の指示が自分で入れ替えは AWS、アドオンは自分。Karpenter は、Node と OS のパッチは AMI の指定しだいで自動で入れ替わり、アドオンと Karpenter 本体は自分。EKS Auto Mode は全部 AWS で、Node は Control Plane に合わせて入れ替わり、最長 21 日で入れ替わり、主なアドオンは組み込み。Fargate は、Node は Pod を作り直すと新しいバージョンになるので自分、OS のパッチは AWS が通知のあと Pod を退去させて入れ替え、アドオンは自分。Hybrid Nodes は全部自分">
  <!-- 見出し -->
  <text class="th" x="16" y="16">Data Plane</text>
  <text class="th" x="176" y="16">Node のバージョン</text>
  <text class="th" x="372" y="16">OS のパッチ</text>
  <text class="th" x="568" y="16">アドオン (CNI・CoreDNS など)</text>

  <!-- セルフマネージドノード -->
  <rect class="row" x="6" y="30" width="748" height="42" rx="6" />
  <text class="name" x="16" y="51">セルフマネージドノード</text>
  <rect class="cell me" x="168" y="34" width="190" height="34" rx="4" />
  <text class="who me" x="176" y="44">自分</text>
  <text class="how" x="176" y="59">AMI を替えて Node を入れ替える</text>
  <rect class="cell me" x="364" y="34" width="190" height="34" rx="4" />
  <text class="who me" x="372" y="44">自分</text>
  <text class="how" x="372" y="59">AMI を選んで Node を入れ替える</text>
  <rect class="cell me" x="560" y="34" width="190" height="34" rx="4" />
  <text class="who me" x="568" y="44">自分</text>

  <!-- マネージドノードグループ -->
  <rect class="row" x="6" y="76" width="748" height="42" rx="6" />
  <text class="name" x="16" y="97">マネージドノードグループ</text>
  <rect class="cell mix" x="168" y="80" width="190" height="34" rx="4" />
  <text class="who mix" x="176" y="90">指示は自分、入れ替えは AWS</text>
  <text class="how" x="176" y="105">PDB を守って順に入れ替える</text>
  <rect class="cell mix" x="364" y="80" width="190" height="34" rx="4" />
  <text class="who mix" x="372" y="90">指示は自分、入れ替えは AWS</text>
  <text class="how" x="372" y="105">パッチ済みの AMI は AWS が出す</text>
  <rect class="cell me" x="560" y="80" width="190" height="34" rx="4" />
  <text class="who me" x="568" y="90">自分</text>

  <!-- Karpenter -->
  <rect class="row" x="6" y="122" width="748" height="42" rx="6" />
  <text class="name" x="16" y="143">Karpenter</text>
  <rect class="cell mix" x="168" y="126" width="190" height="34" rx="4" />
  <text class="who mix" x="176" y="136">AMI の指定しだいで自動</text>
  <text class="how" x="176" y="151">版を固定した alias なら入れ替わる</text>
  <rect class="cell mix" x="364" y="126" width="190" height="34" rx="4" />
  <text class="who mix" x="372" y="136">AMI の指定しだいで自動</text>
  <text class="how" x="372" y="151">@latest なら新しい AMI に入れ替わる</text>
  <rect class="cell me" x="560" y="126" width="190" height="34" rx="4" />
  <text class="who me" x="568" y="136">自分</text>
  <text class="how" x="568" y="151">Karpenter 本体も Helm で上げる</text>

  <!-- EKS Auto Mode -->
  <rect class="row hot" x="6" y="168" width="748" height="42" rx="6" />
  <text class="name hot" x="16" y="189">EKS Auto Mode</text>
  <rect class="cell aws" x="168" y="172" width="190" height="34" rx="4" />
  <text class="who aws" x="176" y="182">AWS</text>
  <text class="how" x="176" y="197">Control Plane に合わせて入れ替わる</text>
  <rect class="cell aws" x="364" y="172" width="190" height="34" rx="4" />
  <text class="who aws" x="372" y="182">AWS</text>
  <text class="how" x="372" y="197">Node は最長 21 日で入れ替わる</text>
  <rect class="cell aws" x="560" y="172" width="190" height="34" rx="4" />
  <text class="who aws" x="568" y="182">AWS (主なものは組み込み)</text>
  <text class="how" x="568" y="197">CNI・CoreDNS・kube-proxy など</text>

  <!-- Fargate -->
  <rect class="row" x="6" y="214" width="748" height="42" rx="6" />
  <text class="name" x="16" y="235">Fargate</text>
  <rect class="cell me" x="168" y="218" width="190" height="34" rx="4" />
  <text class="who me" x="176" y="228">自分</text>
  <text class="how" x="176" y="243">Pod を作り直すと新しい版になる</text>
  <rect class="cell aws" x="364" y="218" width="190" height="34" rx="4" />
  <text class="who aws" x="372" y="228">AWS</text>
  <text class="how" x="372" y="243">通知のあと Pod を退去させる</text>
  <rect class="cell me" x="560" y="218" width="190" height="34" rx="4" />
  <text class="who me" x="568" y="228">自分</text>
  <text class="how" x="568" y="243">CoreDNS など</text>

  <!-- Hybrid Nodes -->
  <rect class="row" x="6" y="260" width="748" height="42" rx="6" />
  <text class="name" x="16" y="281">Hybrid Nodes</text>
  <rect class="cell me" x="168" y="264" width="190" height="34" rx="4" />
  <text class="who me" x="176" y="274">自分</text>
  <text class="how" x="176" y="289">nodeadm upgrade などで上げる</text>
  <rect class="cell me" x="364" y="264" width="190" height="34" rx="4" />
  <text class="who me" x="372" y="274">自分</text>
  <text class="how" x="372" y="289">自分のマシンの OS</text>
  <rect class="cell me" x="560" y="264" width="190" height="34" rx="4" />
  <text class="who me" x="568" y="274">自分</text>
</svg>

<div class="refs upg-refs">

参考: [Update existing cluster to new Kubernetes version](https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html) / [Update a managed node group for your cluster](https://docs.aws.amazon.com/eks/latest/userguide/update-managed-node-group.html) / [Managing AMIs](https://karpenter.sh/docs/tasks/managing-amis/)<br>[Update the Kubernetes Version of an EKS Auto Mode cluster](https://docs.aws.amazon.com/eks/latest/userguide/auto-upgrade.html) / [Set actions for AWS Fargate OS patching events](https://docs.aws.amazon.com/eks/latest/userguide/fargate-pod-patching.html) / [Upgrade hybrid nodes for your cluster](https://docs.aws.amazon.com/eks/latest/userguide/hybrid-nodes-upgrade.html)

</div>

<Link to="dp-options" class="back-link">← 本編に戻る</Link>

<style>
.upg-fig { display: block; width: 100%; max-height: 19.5rem; margin-top: 0.5rem; color: var(--theme-text); }
.upg-fig .th { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; dominant-baseline: central; }
.upg-fig rect.row { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1; }
.upg-fig rect.row.hot { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.upg-fig .name { fill: var(--theme-navy); font-size: 12px; font-weight: 700; dominant-baseline: central; }
.upg-fig .name.hot { fill: var(--theme-red); }
.upg-fig rect.cell.me { fill: var(--theme-gray-100); }
.upg-fig rect.cell.mix { fill: var(--theme-gray-50); stroke: var(--theme-gray-300); }
.upg-fig rect.cell.aws { fill: #fff; stroke: var(--theme-red); }
.upg-fig .who { font-size: 11.5px; font-weight: 700; dominant-baseline: central; }
.upg-fig .who.me { fill: var(--theme-gray-700); }
.upg-fig .who.mix { fill: var(--theme-navy); }
.upg-fig .who.aws { fill: var(--theme-red); }
.upg-fig .how { fill: var(--theme-gray-700); font-size: 10px; dominant-baseline: central; }
.slidev-layout .upg-refs { right: 8rem; font-size: 0.6rem; line-height: 1.6; }
</style>

---
title: ECS ではなく EKS (Kubernetes) にした理由
# Fargate とは のスライドからリンクする
routeAlias: ecs-vs-eks
---

Fargate は ECS でも EKS でも使える。管理役に *Kubernetes* を選んだのは柔軟性のため

<svg class="ecs-fig" viewBox="0 0 760 286" role="img" aria-label="管理役は ECS (AWS 独自) と EKS (Kubernetes) の 2 つ。ECS の動かす場所は EC2 と Fargate。使える道具は AWS が用意した機能が中心で、自分で拡張するのは基本はできず、AWS 専用。EKS の動かす場所は EC2、Fargate、Karpenter、Auto Mode など。使える道具は Helm・Operator・Argo CD・KEDA など OSS が多く、独自のリソース (CRD) やコントローラーを足せ、他のクラウドや手元 (kind など) でも同じマニフェストが動く。最初に Kubernetes を選んでおいたから、Data Plane だけを Fargate から Auto Mode に乗り換えられた">
  <defs>
    <marker id="ecs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- ECS -->
  <rect class="panel" x="6" y="6" width="366" height="246" rx="10" />
  <line class="link" x1="50" y1="54" x2="50" y2="74" />
  <line class="link" x1="122" y1="54" x2="122" y2="74" />
  <rect class="mgr" x="22" y="18" width="334" height="36" rx="8" />
  <text class="t-role" x="32" y="36">管理役</text>
  <text class="t-mgr" x="189" y="36">ECS (AWS 独自)</text>
  <rect class="dp" x="22" y="74" width="56" height="24" rx="12" />
  <text class="t-dp" x="50" y="86">EC2</text>
  <rect class="dp" x="86" y="74" width="72" height="24" rx="12" />
  <text class="t-dp" x="122" y="86">Fargate</text>
  <text class="t-role end" x="356" y="86">動かす場所 (Data Plane)</text>
  <text class="t-lbl" x="22" y="136">使える道具</text>
  <text class="t-val" x="22" y="154">AWS が用意した機能が中心</text>
  <text class="t-lbl" x="22" y="178">自分で拡張する</text>
  <text class="t-val" x="22" y="196">基本はできない</text>
  <text class="t-lbl" x="22" y="220">持ち運び</text>
  <text class="t-val" x="22" y="238">AWS 専用</text>

  <!-- EKS -->
  <rect class="panel hot" x="388" y="6" width="366" height="246" rx="10" />
  <line class="link" x1="432" y1="54" x2="432" y2="74" />
  <line class="link" x1="504" y1="54" x2="504" y2="74" />
  <line class="link" x1="589" y1="54" x2="589" y2="74" />
  <line class="link" x1="688" y1="54" x2="688" y2="74" />
  <rect class="mgr hot" x="404" y="18" width="334" height="36" rx="8" />
  <text class="t-role" x="414" y="36">管理役</text>
  <text class="t-mgr hot" x="571" y="36">EKS (Kubernetes)</text>
  <rect class="dp" x="404" y="74" width="56" height="24" rx="12" />
  <text class="t-dp" x="432" y="86">EC2</text>
  <rect class="dp" x="468" y="74" width="72" height="24" rx="12" />
  <text class="t-dp" x="504" y="86">Fargate</text>
  <rect class="dp" x="548" y="74" width="82" height="24" rx="12" />
  <text class="t-dp" x="589" y="86">Karpenter</text>
  <rect class="dp" x="638" y="74" width="100" height="24" rx="12" />
  <text class="t-dp" x="688" y="86">Auto Mode など</text>
  <text class="t-lbl" x="404" y="136">使える道具</text>
  <text class="t-val" x="404" y="154">Helm・Operator・Argo CD・KEDA など OSS が多い</text>
  <text class="t-lbl" x="404" y="178">自分で拡張する</text>
  <text class="t-val" x="404" y="196">独自のリソース (CRD) やコントローラーを足せる</text>
  <text class="t-lbl" x="404" y="220">持ち運び</text>
  <text class="t-val" x="404" y="238">他のクラウドや手元 (kind など) でも同じマニフェストが動く</text>

  <g v-click>
    <path class="move" d="M504,100 Q596,128 684,102" marker-end="url(#ecs-arrow)" />
    <text class="t-move" x="380" y="272">最初に Kubernetes を選んでおいたから、Data Plane だけを Fargate から Auto Mode に乗り換えられた</text>
  </g>
</svg>

<Link to="fargate" class="back-link">← Fargate とはに戻る</Link>

<style>
.ecs-fig { display: block; width: 100%; max-height: 19rem; margin-top: 0.5rem; color: var(--theme-text); }
.ecs-fig rect.panel { fill: none; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.ecs-fig rect.panel.hot { stroke: var(--theme-red); stroke-width: 2; }
.ecs-fig rect.mgr { fill: var(--theme-gray-50); stroke: var(--theme-navy); stroke-width: 1.5; }
.ecs-fig rect.mgr.hot { fill: var(--theme-red-50); stroke: var(--theme-red); }
.ecs-fig rect.dp { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.2; }
.ecs-fig line.link { stroke: var(--theme-gray-500); stroke-width: 1.2; }
.ecs-fig path.move { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.ecs-fig .t-role { fill: var(--theme-gray-500); font-size: 10px; font-weight: 700; dominant-baseline: central; }
.ecs-fig .t-role.end { text-anchor: end; }
.ecs-fig .t-mgr { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ecs-fig .t-mgr.hot { fill: var(--theme-red); }
.ecs-fig .t-dp { fill: var(--theme-navy); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.ecs-fig .t-lbl { fill: var(--theme-gray-500); font-size: 10.5px; font-weight: 700; dominant-baseline: central; }
.ecs-fig .t-val { fill: var(--theme-text); font-size: 11px; dominant-baseline: central; }
.ecs-fig .t-move { fill: var(--theme-red); font-size: 12px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
</style>

---
layout: section
title: Appendix 4
toc: アドオンと周辺
tocLevel: 2
---

# アドオンと周辺

---
title: 標準のアドオンとは
# バージョンアップはどう変わる? からリンクする
routeAlias: std-addons
---

Kubernetes を EKS で動かすのに*ほぼ必ず要る部品*。EKS ではアドオンとして入れる

<svg class="addon-fig" viewBox="0 0 760 330" role="img" aria-label="Karpenter が Node を立て、VPC CNI が Pod に IP を割り当て、kube-proxy が Service 宛ての通信を Pod に振り分け、CoreDNS が名前を引き、EBS CSI ドライバーが EBS を Pod につなぎ、Load Balancer Controller がクラスターの外に ALB を作る">
  <defs>
    <marker id="addon-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="alb" x="6" y="120" width="84" height="44" rx="6" />
  <text class="box-label" x="48" y="142">ALB</text>

  <rect class="frame" x="140" y="8" width="614" height="314" rx="12" />
  <text class="frame-label" x="154" y="312">クラスター</text>

  <rect class="node" x="340" y="70" width="240" height="200" rx="10" />
  <text class="node-label" x="352" y="92">Node</text>
  <rect class="pod" x="358" y="110" width="94" height="44" rx="8" />
  <text class="pod-label" x="405" y="132">Pod</text>
  <rect class="pod" x="470" y="110" width="94" height="44" rx="8" />
  <text class="pod-label" x="517" y="132">Pod</text>
  <rect class="vol" x="358" y="205" width="94" height="40" rx="6" />
  <text class="box-label" x="405" y="225">EBS</text>
  <line class="link" x1="405" y1="154" x2="405" y2="205" />

  <rect class="chip" x="160" y="24" width="150" height="42" rx="8" />
  <text class="chip-name" x="235" y="41">Karpenter</text>
  <text class="chip-role" x="235" y="58">Node を立てる・消す</text>
  <path class="arrow" d="M310,45 L338,82" marker-end="url(#addon-arrow)" />

  <rect class="chip" x="160" y="121" width="150" height="42" rx="8" />
  <text class="chip-name" x="235" y="138">LB Controller</text>
  <text class="chip-role" x="235" y="155">ALB を作る</text>
  <path class="arrow" d="M160,142 L94,142" marker-end="url(#addon-arrow)" />

  <rect class="chip" x="160" y="204" width="150" height="42" rx="8" />
  <text class="chip-name" x="235" y="221">EBS CSI ドライバー</text>
  <text class="chip-role" x="235" y="238">EBS を Pod につなぐ</text>
  <path class="arrow" d="M310,225 L354,225" marker-end="url(#addon-arrow)" />

  <rect class="chip" x="600" y="24" width="140" height="42" rx="8" />
  <text class="chip-name" x="670" y="41">VPC CNI</text>
  <text class="chip-role" x="670" y="58">Pod に IP を割り当てる</text>
  <path class="arrow" d="M600,50 L540,106" marker-end="url(#addon-arrow)" />

  <rect class="chip" x="600" y="111" width="140" height="42" rx="8" />
  <text class="chip-name" x="670" y="128">kube-proxy</text>
  <text class="chip-role" x="670" y="145">Service の宛先を振り分け</text>
  <path class="arrow" d="M600,132 L568,132" marker-end="url(#addon-arrow)" />

  <rect class="chip" x="600" y="204" width="140" height="42" rx="8" />
  <text class="chip-name" x="670" y="221">CoreDNS</text>
  <text class="chip-role" x="670" y="238">名前を引く</text>
  <path class="arrow" d="M568,150 L600,212" marker-end="url(#addon-arrow)" />
</svg>

<p class="addon-abbr"><b>CNI</b>: Container Network Interface / <b>CSI</b>: Container Storage Interface / <b>EBS</b>: Elastic Block Store / <b>ALB</b>: Application Load Balancer</p>

<style>
.addon-abbr { margin: 0.25rem 0 0; color: var(--theme-muted); font-size: 0.6rem; text-align: center; }
.addon-fig { display: block; width: 82%; margin: 0 auto; color: var(--theme-text); }
.addon-fig .frame { fill: none; stroke: currentColor; stroke-width: 2; }
.addon-fig .frame-label { fill: currentColor; font-size: 14px; font-weight: 700; }
.addon-fig .node { fill: var(--theme-gray-50); stroke: currentColor; stroke-width: 2; }
.addon-fig .node-label { fill: currentColor; font-size: 13px; font-weight: 700; }
.addon-fig .pod { fill: var(--theme-red); }
.addon-fig .pod-label { fill: #fff; font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.addon-fig .vol,
.addon-fig .alb { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 2; }
.addon-fig .box-label { fill: currentColor; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.addon-fig .link { stroke: var(--theme-gray-500); stroke-width: 2; }
/* アドオンは赤の点線の枠。何をするかを 2 行目に書く */
.addon-fig .chip { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; stroke-dasharray: 5 3; }
.addon-fig .chip-name { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; }
.addon-fig .chip-role { fill: var(--theme-muted); font-size: 10.5px; text-anchor: middle; }
.addon-fig .arrow { fill: none; stroke: var(--theme-red); stroke-width: 2; }
</style>

<Link to="version-up" class="back-link">← 本編に戻る</Link>

---
title: Ingress と LB Controller と ALB
# EKS Auto Mode とは / バージョンアップはどう変わる? からリンクする
routeAlias: lb-controller
---

*Ingress* は注文書、*LB Controller* は注文書を読む係、*ALB* は係が作る実物

<svg class="lbc-fig" viewBox="0 0 760 200" role="img" aria-label="クラスターの中の Ingress を LB Controller が読み、AWS の API でクラスターの外に ALB を作る。利用者のリクエストは ALB から Service、Pod へ届く">
  <defs>
    <marker id="lbc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="frame" x="6" y="8" width="520" height="184" rx="12" />
  <text class="frame-label" x="20" y="182">クラスター</text>

  <!-- Ingress: 注文書 -->
  <rect class="doc" x="30" y="34" width="190" height="104" rx="6" />
  <text class="doc-title" x="44" y="56">Ingress</text>
  <text class="tag" x="208" y="55">in etcd</text>
  <text class="code" x="44" y="80">ingressClassName: alb</text>
  <text class="code" x="44" y="100">host: api.example.com</text>
  <text class="code" x="44" y="120">/ → Service api</text>

  <!-- LB Controller: 係 -->
  <rect class="chip" x="320" y="62" width="180" height="48" rx="8" />
  <text class="chip-name" x="410" y="82">LB Controller</text>
  <text class="chip-role" x="410" y="100">Ingress を見張る係</text>
  <path class="arrow" d="M220,86 L316,86" marker-end="url(#lbc-arrow)" />
  <text class="step" x="268" y="76">① 読む</text>

  <!-- ALB: 実物 -->
  <rect class="alb" x="610" y="62" width="130" height="48" rx="6" />
  <text class="box-label" x="675" y="86">ALB</text>
  <path class="arrow" d="M500,86 L606,86" marker-end="url(#lbc-arrow)" />
  <text class="step" x="556" y="76">② AWS API で作る</text>
  <text class="note" x="675" y="134">AWS コンソールの EC2 →</text>
  <text class="note" x="675" y="150">ロードバランサーで見える</text>

  <!-- リクエストの流れ -->
  <path class="req" d="M670,20 L670,58" marker-end="url(#lbc-arrow)" />
  <text class="note" x="684" y="38" text-anchor="start">利用者</text>
  <path class="req" d="M610,98 C560,160 420,170 330,160" marker-end="url(#lbc-arrow)" />
  <text class="note" x="290" y="164">Service → Pod</text>
</svg>

<svg class="lbm-fig" viewBox="0 0 760 96" role="img" aria-label="自前 (移行前) の LB Controller はクラスターの中の Pod として動き、IngressClass の controller は ingress.k8s.aws/alb、上げるのは自分。Auto Mode の組み込みは AWS の管理側で動き Pod は見えない。IngressClass の controller は eks.amazonaws.com/alb、上げるのは AWS">
  <!-- 自前 -->
  <rect class="own" x="6" y="4" width="366" height="88" rx="10" />
  <text class="t-title" x="18" y="22">自前 (移行前)</text>
  <text class="t-who hot" x="360" y="22">上げるのは自分</text>
  <rect class="ctl" x="18" y="34" width="150" height="24" rx="6" />
  <text class="t-ctl" x="93" y="46">LB Controller の Pod</text>
  <text class="t-where" x="180" y="46">クラスターの中で動く</text>
  <text class="t-key" x="18" y="76">IngressClass</text>
  <text class="t-code" x="96" y="76">controller: ingress.k8s.aws/alb</text>
  <!-- Auto Mode の組み込み -->
  <rect class="aws" x="388" y="4" width="366" height="88" rx="10" />
  <text class="t-title" x="400" y="22">Auto Mode の組み込み</text>
  <text class="t-who" x="742" y="22">上げるのは AWS</text>
  <rect class="ctl aws-ctl" x="400" y="34" width="110" height="24" rx="6" />
  <text class="t-ctl aws-t" x="455" y="46">LB Controller</text>
  <text class="t-where" x="522" y="46">AWS の管理側。Pod は見えない</text>
  <text class="t-key" x="400" y="76">IngressClass</text>
  <text class="t-code" x="478" y="76">controller: eks.amazonaws.com/alb</text>
</svg>

<div class="lbc-notes">

- ALB は、作った係が管理する。係を Auto Mode の組み込みに替えると*新しい ALB が作られる*ので、DNS の向き先を切り替える
- ALB をコンソールで直接変えても、係が Ingress の内容に戻す。変えるのは Ingress (Helm の values) のほう

</div>

<div class="refs">

参考: [Create an IngressClass to configure an Application Load Balancer](https://docs.aws.amazon.com/eks/latest/userguide/auto-configure-alb.html) / [Enable EKS Auto Mode on existing EKS clusters](https://docs.aws.amazon.com/eks/latest/userguide/migrate-auto.html)

</div>

<small><Link to="gateway-api">Ingress の次の世代 (Gateway API) とは →</Link></small>

<div class="back-link lbc-back">← <Link to="automode">Auto Mode とは</Link> / <Link to="version-up">バージョンアップ</Link> に戻る</div>

<style>
.lbc-fig { display: block; width: 66%; margin: 0 auto; color: var(--theme-text); }
.lbc-fig .frame { fill: none; stroke: currentColor; stroke-width: 2; }
.lbc-fig .frame-label { fill: currentColor; font-size: 13px; font-weight: 700; }
/* Ingress は注文書なので、紙に見えるよう灰色の地にする */
.lbc-fig .doc { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 4 3; }
.lbc-fig .doc-title { fill: currentColor; font-size: 14px; font-weight: 700; }
/* Ingress の置き場所。データとして etcd に入ることを示す */
.lbc-fig .tag { fill: var(--theme-muted); font-size: 10.5px; font-family: var(--theme-font-mono, ui-monospace, monospace); text-anchor: end; }
.lbc-fig .code { fill: var(--theme-muted); font-size: 11px; font-family: var(--theme-font-mono, ui-monospace, monospace); }
/* アドオンは 標準のアドオンとは の図と同じ赤の点線の枠 */
.lbc-fig .chip { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; stroke-dasharray: 5 3; }
.lbc-fig .chip-name { fill: var(--theme-red); font-size: 14px; font-weight: 700; text-anchor: middle; }
.lbc-fig .chip-role { fill: var(--theme-muted); font-size: 11px; text-anchor: middle; }
.lbc-fig .alb { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 2; }
.lbc-fig .box-label { fill: currentColor; font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.lbc-fig .arrow { fill: none; stroke: var(--theme-red); stroke-width: 2; }
.lbc-fig .step { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; }
.lbc-fig .req { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 3 3; }
.lbc-fig .note { fill: var(--theme-muted); font-size: 11px; text-anchor: middle; }

.lbm-fig { display: block; width: 100%; max-height: 5.5rem; margin: 0.25rem auto 0; color: var(--theme-text); }
.lbm-fig rect.own { fill: none; stroke: currentColor; stroke-width: 1.5; }
.lbm-fig rect.aws { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 5 3; }
.lbm-fig rect.ctl { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 5 3; }
.lbm-fig rect.ctl.aws-ctl { fill: #fff; stroke: var(--theme-gray-500); stroke-dasharray: none; }
.lbm-fig .t-title { fill: currentColor; font-size: 12.5px; font-weight: 700; dominant-baseline: central; }
.lbm-fig .t-who { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; text-anchor: end; dominant-baseline: central; }
.lbm-fig .t-who.hot { fill: var(--theme-red); }
.lbm-fig .t-ctl { fill: var(--theme-red); font-size: 11px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.lbm-fig .t-ctl.aws-t { fill: var(--theme-gray-700); }
.lbm-fig .t-where { fill: var(--theme-gray-700); font-size: 11px; dominant-baseline: central; }
.lbm-fig .t-key { fill: var(--theme-gray-500); font-size: 10.5px; font-weight: 700; dominant-baseline: central; }
.lbm-fig .t-code { fill: var(--theme-navy); font-size: 11px; font-family: var(--theme-font-mono, ui-monospace, monospace); dominant-baseline: central; }

.lbc-notes {
  font-size: 0.78em;
}

.lbc-back a {
  font-size: inherit;
}
</style>

---
title: Ingress と Gateway API
# Ingress と LB Controller と ALB からリンクする
routeAlias: gateway-api
---

*Gateway API* は Ingress の次の世代の、入口の書き方。入口とルーティングを*別のリソースに分ける*

<svg class="gw-fig" viewBox="0 0 760 180" role="img" aria-label="Ingress は 1 つのリソースに入口とルーティングを全部書く。Gateway API では、GatewayClass、入口の Gateway、ルーティングの HTTPRoute に分かれ、Gateway はインフラの担当、HTTPRoute はアプリの担当が書ける">
  <rect class="panel" x="6" y="6" width="220" height="168" rx="10" />
  <text class="panel-title" x="116" y="32">Ingress (今)</text>
  <rect class="res" x="36" y="52" width="160" height="96" rx="6" />
  <text class="res-title" x="116" y="74">Ingress</text>
  <text class="res-note" x="116" y="98">入口 (ALB の設定)</text>
  <text class="res-note" x="116" y="116">ルーティング</text>
  <text class="res-note" x="116" y="134">alb.ingress… のアノテーション</text>
  <rect class="panel" x="238" y="6" width="516" height="168" rx="10" />
  <text class="panel-title" x="496" y="32">Gateway API</text>
  <rect class="res gw" x="258" y="62" width="140" height="66" rx="6" />
  <text class="res-title" x="328" y="84">GatewayClass</text>
  <text class="res-note" x="328" y="108">どの LB の係を使うか</text>
  <rect class="res gw" x="424" y="62" width="140" height="66" rx="6" />
  <text class="res-title" x="494" y="84">Gateway</text>
  <text class="res-note" x="494" y="108">入口 (ALB そのもの)</text>
  <rect class="res route" x="590" y="62" width="148" height="66" rx="6" />
  <text class="res-title route" x="664" y="84">HTTPRoute</text>
  <text class="res-note" x="664" y="108">どのパスをどの Service へ</text>
  <line class="link" x1="398" y1="95" x2="424" y2="95" />
  <line class="link" x1="564" y1="95" x2="590" y2="95" />
  <text class="owner" x="411" y="152">インフラの担当</text>
  <text class="owner route" x="664" y="152">アプリの担当</text>
</svg>

<div class="gw-notes">

- 重みづけ (新しい版に 1 割だけ流す) やヘッダーでの振り分けを、アノテーションではなく標準の項目で書ける
- Ingress の API は*凍結*され、Kubernetes は Gateway API を勧めている。GA のままで、廃止の予定はない
- Auto Mode の組み込みの ALB は、AWS のドキュメントでは Ingress だけ。今回は Ingress のまま移し、Gateway API は*分けて*考える

</div>

<div class="refs">

参考: [Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) / [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/) / [Create an IngressClass to configure an Application Load Balancer](https://docs.aws.amazon.com/eks/latest/userguide/auto-configure-alb.html)

</div>


<Link to="lb-controller" class="back-link">← Ingress と LB Controller と ALB に戻る</Link>

<style>
.gw-fig { display: block; width: 100%; max-height: 12rem; margin-top: 0.5rem; color: var(--theme-text); }
.gw-fig .panel { fill: none; stroke: var(--theme-gray-300, #d1d5db); stroke-width: 1.5; }
.gw-fig .panel-title { fill: currentColor; font-size: 15px; font-weight: 700; text-anchor: middle; }
.gw-fig .res { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; }
.gw-fig .res.gw { fill: #fff; stroke: var(--theme-navy); }
.gw-fig .res.route { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.gw-fig .res-title { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.gw-fig .res-title.route { fill: var(--theme-red); }
.gw-fig .res-note { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.gw-fig .link { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.gw-fig .owner { fill: var(--theme-navy); font-size: 12px; font-weight: 700; text-anchor: middle; }
.gw-fig .owner.route { fill: var(--theme-red); }

.gw-notes {
  font-size: 0.72rem;
}

.gw-notes li {
  margin: 0;
  line-height: 1.5;
}
</style>

---
title: EKS Capability とは
# バージョンアップはどう変わる? / Auto Mode で解消されること からリンクする
routeAlias: eks-capability
---

*EKS Capability* は、よく使う道具を *AWS が管理*してくれる機能。道具は*クラスターの外*で動く

<svg class="cap-fig" viewBox="0 0 760 300" role="img" aria-label="自分で入れる Argo CD は、server・repo-server・controller などの Pod 一式としてクラスターの中で動き、上げる・直すのは自分、ログインも自分で用意する。EKS Capability の Argo CD (type: ARGOCD) は AWS の管理側 (クラスターの外) で動き、クラスターの中には Application などの設定だけが残る。上げる・直すのは AWS、ログインは IAM Identity Center。選べる道具は Argo CD・ACK・kro。自分で入れて上げるのは LB Controller・External Secrets・New Relic・Aikido など。クラスターの外で動くので Auto Mode に移す対象に入らず、移す前後で同期が続くかを確かめるだけ">
  <defs>
    <marker id="cap-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>

  <!-- 左: 自分で入れる -->
  <text class="t-head" x="186" y="14">自分で入れる (以前)</text>
  <rect class="frame" x="6" y="28" width="360" height="128" rx="12" />
  <text class="t-frame" x="20" y="146">クラスター</text>
  <rect class="chip" x="40" y="62" width="292" height="48" rx="8" />
  <text class="t-chip" x="186" y="80">Argo CD の Pod 一式</text>
  <text class="t-chip-role" x="186" y="98">server・repo-server・controller など</text>
  <rect class="lbl" x="20" y="166" width="86" height="20" rx="10" />
  <text class="t-lbl" x="63" y="176">上げる・直す</text>
  <text class="t-val hot" x="114" y="176">自分</text>
  <rect class="lbl" x="20" y="192" width="86" height="20" rx="10" />
  <text class="t-lbl" x="63" y="202">ログイン</text>
  <text class="t-val" x="114" y="202">自分で用意</text>

  <!-- 右: EKS Capability -->
  <text class="t-head" x="574" y="14">EKS Capability (今)</text>
  <rect class="aws" x="394" y="28" width="360" height="52" rx="10" />
  <text class="t-aws" x="408" y="42">AWS の管理側 (クラスターの外)</text>
  <text class="t-cap" x="574" y="64">Argo CD (type: ARGOCD)</text>
  <path class="arrow" d="M574,80 L574,102" marker-end="url(#cap-arrow)" />
  <rect class="frame" x="394" y="98" width="360" height="58" rx="12" />
  <text class="t-frame" x="408" y="146">クラスター</text>
  <rect class="doc" x="470" y="106" width="270" height="26" rx="6" />
  <text class="t-code" x="605" y="119">argocd: Application などの設定だけ</text>
  <rect class="lbl" x="408" y="166" width="86" height="20" rx="10" />
  <text class="t-lbl" x="451" y="176">上げる・直す</text>
  <text class="t-val" x="502" y="176">AWS</text>
  <rect class="lbl" x="408" y="192" width="86" height="20" rx="10" />
  <text class="t-lbl" x="451" y="202">ログイン</text>
  <text class="t-val" x="502" y="202">IAM Identity Center</text>

  <!-- 道具の分かれ方 -->
  <line class="sep" x1="6" y1="222" x2="754" y2="222" />
  <text class="t-sub hot" x="20" y="238">自分で入れて上げる</text>
  <rect class="chip" x="20" y="250" width="100" height="22" rx="11" />
  <text class="t-tool hot" x="70" y="261">LB Controller</text>
  <rect class="chip" x="128" y="250" width="120" height="22" rx="11" />
  <text class="t-tool hot" x="188" y="261">External Secrets</text>
  <rect class="chip" x="256" y="250" width="80" height="22" rx="11" />
  <text class="t-tool hot" x="296" y="261">New Relic</text>
  <rect class="chip" x="20" y="276" width="92" height="22" rx="11" />
  <text class="t-tool hot" x="66" y="287">Aikido など</text>
  <text class="t-sub" x="408" y="238">EKS Capability で選べる道具</text>
  <rect class="tool-aws" x="408" y="250" width="76" height="22" rx="11" />
  <text class="t-tool" x="446" y="261">Argo CD</text>
  <rect class="tool-aws" x="492" y="250" width="56" height="22" rx="11" />
  <text class="t-tool" x="520" y="261">ACK</text>
  <rect class="tool-aws" x="556" y="250" width="56" height="22" rx="11" />
  <text class="t-tool" x="584" y="261">kro</text>
</svg>

<div v-click class="cap-notes">

クラスターの外で動くので、*Auto Mode に移す対象に入らない*。移す前後で同期が続くかを確かめるだけ

</div>

<div class="refs">

参考: [Amazon EKS Capabilities](https://docs.aws.amazon.com/eks/latest/userguide/capabilities.html)

</div>

<div class="back-link cap-back">← <Link to="version-up">バージョンアップ</Link> に戻る</div>

<style>
.cap-fig { display: block; width: 100%; max-height: 18rem; margin-top: 0.25rem; color: var(--theme-text); }
.cap-fig rect.frame { fill: none; stroke: currentColor; stroke-width: 2; }
/* 自分で上げる部品は 標準のアドオンとは の図と同じ赤の点線の枠 */
.cap-fig rect.chip { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 5 3; }
/* AWS が管理する側は灰色の点線 */
.cap-fig rect.aws { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 2; stroke-dasharray: 5 3; }
.cap-fig rect.tool-aws { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.2; }
.cap-fig rect.doc { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 4 3; }
.cap-fig rect.lbl { fill: var(--theme-gray-50); stroke: var(--theme-gray-300); stroke-width: 1; }
.cap-fig path.arrow { fill: none; stroke: var(--theme-gray-500); stroke-width: 1.5; stroke-dasharray: 3 3; }
.cap-fig line.sep { stroke: var(--theme-gray-300); stroke-width: 1; }
.cap-fig .t-head { fill: currentColor; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-frame { fill: currentColor; font-size: 11px; font-weight: 700; dominant-baseline: central; }
.cap-fig .t-chip { fill: var(--theme-red); font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-chip-role { fill: var(--theme-muted); font-size: 10.5px; text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-aws { fill: var(--theme-muted); font-size: 10.5px; font-weight: 700; dominant-baseline: central; }
.cap-fig .t-cap { fill: currentColor; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-code { fill: var(--theme-muted); font-size: 11px; font-family: var(--theme-font-mono, ui-monospace, monospace); text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-lbl { fill: var(--theme-gray-700); font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-val { fill: var(--theme-text); font-size: 11.5px; font-weight: 700; dominant-baseline: central; }
.cap-fig .t-val.hot { fill: var(--theme-red); }
.cap-fig .t-sub { fill: var(--theme-gray-700); font-size: 11px; font-weight: 700; dominant-baseline: central; }
.cap-fig .t-sub.hot { fill: var(--theme-red); }
.cap-fig .t-tool { fill: var(--theme-gray-700); font-size: 10.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.cap-fig .t-tool.hot { fill: var(--theme-red); }

.cap-notes {
  font-size: 0.78em;
}

.cap-back a {
  font-size: inherit;
}
</style>

---
title: クラスターのロールに足す権限
# 移行の手順の補足。既存のクラスターで Auto Mode を有効にする前に足す
routeAlias: cluster-role
---

Auto Mode では *EKS が自分のアカウントに EC2・EBS・ALB を作る*。その権限をクラスターのロールに足す

<svg class="role-fig" viewBox="0 0 760 230" role="img" aria-label="EKS はクラスターのロールを引き受けるときに、セッションに eks:eks-cluster-name というキーのタグを付ける。ポリシーは、そのタグと同じ値のタグが付いた EC2 や EBS だけを作ったり消したりできるようにしている">
  <defs>
    <marker id="role-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" class="arrow-head" />
    </marker>
  </defs>
  <rect class="box" x="2" y="60" width="106" height="70" rx="8" />
  <text class="box-title" x="55" y="88">EKS</text>
  <text class="box-note" x="55" y="110">Auto Mode の係</text>
  <line class="flow" x1="108" y1="95" x2="186" y2="95" marker-end="url(#role-arrow)" />
  <text class="flow-label" x="146" y="84">AssumeRole</text>
  <rect class="box role" x="188" y="20" width="250" height="150" rx="8" />
  <text class="box-title role" x="313" y="44">クラスターのロール</text>
  <text class="item" x="204" y="70">許可ポリシー (足す 4 つ)</text>
  <text class="item small" x="214" y="90">Compute: EC2 (Node)</text>
  <text class="item small" x="214" y="106">BlockStorageV2: EBS</text>
  <text class="item small" x="214" y="122">LoadBalancing: ALB / NLB</text>
  <text class="item small" x="214" y="138">Networking: ENI・Pod の IP</text>
  <text class="item strong" x="204" y="160">信頼ポリシー: sts:TagSession を足す</text>
  <line class="flow" x1="438" y1="95" x2="488" y2="95" marker-end="url(#role-arrow)" />
  <rect class="box session" x="490" y="40" width="264" height="110" rx="8" />
  <text class="box-title" x="622" y="64">タグ付きのセッション</text>
  <rect class="tag" x="510" y="80" width="224" height="28" rx="14" />
  <text class="tag-label" x="622" y="94">eks:eks-cluster-name = dev-…-eks</text>
  <text class="box-note" x="622" y="128">このタグと同じ値のタグが付いた</text>
  <text class="box-note" x="622" y="142">EC2・EBS だけを作れる・消せる</text>
  <text class="foot" x="380" y="200">タグは「キー = 値」。同じアカウントに別のクラスターがあっても、そのクラスターの Node には触れない</text>
</svg>

<div class="refs">

参考: [Enable EKS Auto Mode on an existing cluster](https://docs.aws.amazon.com/eks/latest/userguide/auto-enable-existing.html) / [Passing session tags in AWS STS](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html)

</div>

<style>
.role-fig { display: block; width: 100%; max-height: 18rem; margin-top: 0.75rem; color: var(--theme-text); }
.role-fig .box { fill: #fff; stroke: var(--theme-navy); stroke-width: 1.5; }
.role-fig .box.role { stroke: var(--theme-red); stroke-width: 2; }
.role-fig .box.session { fill: var(--theme-gray-50); }
.role-fig .box-title { fill: var(--theme-navy); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.role-fig .box-title.role { fill: var(--theme-red); }
.role-fig .box-note { fill: var(--theme-gray-700); font-size: 11px; text-anchor: middle; dominant-baseline: central; }
.role-fig .item { fill: var(--theme-gray-700); font-size: 12px; font-weight: 700; }
.role-fig .item.small { font-size: 11px; font-weight: 400; }
.role-fig .item.strong { fill: var(--theme-red); }
.role-fig .tag { fill: var(--theme-red-50); stroke: var(--theme-red); }
.role-fig .tag-label { fill: var(--theme-red); font-size: 11px; font-family: monospace; text-anchor: middle; dominant-baseline: central; }
.role-fig .flow { stroke: var(--theme-gray-500); stroke-width: 1.5; }
.role-fig .arrow-head { fill: var(--theme-gray-500); }
.role-fig .flow-label { fill: var(--theme-gray-700); font-size: 10px; font-family: monospace; text-anchor: middle; }
.role-fig .foot { fill: currentColor; font-size: 12px; text-anchor: middle; }
</style>

<Link to="migration-steps" class="back-link">← 移行の手順に戻る</Link>
