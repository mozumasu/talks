---
layout: section
title: '04'
toc: 空きの IP を監視する
---

# 空きの IP を監視する

---
title: 空きの数はどこで取れる?
clicks: 1
---

<p class="lead">API では取れるが、<em>CloudWatch のメトリクスには無い</em></p>

<div class="src-cols">
<div>
<p class="src-h">EC2 の API (DescribeSubnets)</p>

```json {4}
{
  "CidrBlock": "10.0.2.0/24",
  "AvailabilityZone": "ap-northeast-1c",
  "AvailableIpAddressCount": 54
}
```

</div>
<div v-click="1">
<p class="src-h">CloudWatch の VPC のメトリクス</p>
<ul class="src-list">
  <li><code>NetworkAddressUsage</code><span>VPC ごと、24 時間ごと</span></li>
  <li class="is-none">サブネットの空きの数<span>載っていない</span></li>
</ul>
</div>
</div>

<div class="refs">

参考: [Subnet (Amazon EC2 API Reference)](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html) / [CloudWatch metrics for your VPCs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cloudwatch.html)

</div>

<style>
.src-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 1rem; --slidev-code-font-size: 0.95rem; --slidev-code-line-height: 1.7; }
.slidev-layout .src-h { margin: 0 0 0.5rem; color: var(--theme-gray-700); font-size: 1.05rem; font-weight: 700; }
.slidev-layout .src-list { margin: 0; padding: 0; list-style: none; }
.slidev-layout .src-list li { display: flex; flex-direction: column; gap: 0.2rem; margin: 0 0 0.7rem; padding: 0.7rem 1rem; border: 1.5px solid var(--theme-gray-300); border-radius: 10px; font-size: 1.1rem; font-weight: 700; }
.slidev-layout .src-list li::before { content: none; }
.slidev-layout .src-list li span { color: var(--theme-gray-700); font-size: 0.9rem; font-weight: 400; }
.slidev-layout .src-list li.is-none { border: 1.5px dashed var(--theme-red); color: var(--theme-red); }
.slidev-layout .src-list li.is-none span { color: var(--theme-red); font-weight: 700; }
</style>

<!--
空きの IP を監視するには、まず数を取る必要があります。

サブネットの空きの数は EC2 の API で取れます。describe-subnets の AvailableIpAddressCount です。値は例です。

[click] ところが、CloudWatch のメトリクスにはありません。VPC のメトリクスのページに載っているのは、VPC ごとのアドレスの使用量で、24 時間ごとの値です。サブネットごとの空きの数は載っていません。

そのままではアラームを作れないので、まず AWS が勧める方法を調べました。
-->

---
title: AWS のベストプラクティスが挙げる方法
clicks: 1
---

<blockquote class="doc-quote is-two">
  <p lang="en">You can monitor the IP addresses inventory of subnets using <em>CNI Metrics Helper</em>.</p>
  <p lang="en">You can also set <em>CloudWatch alarms</em> to get notified if a subnet is running out of IP addresses.</p>
  <footer>サブネットの IP の在庫は CNI Metrics Helper で監視できる。CloudWatch のアラームで、サブネットの IP が足りなくなりそうなときに通知も受けられる</footer>
</blockquote>

<p v-click="1" class="doc-next">Auto Mode でも使える?</p>

<div class="refs">

出典: [Optimizing IP address utilization (Amazon EKS Best Practices Guide)](https://docs.aws.amazon.com/eks/latest/best-practices/ip-opt.html)

</div>

<!--
EKS のベストプラクティスには、IP の在庫を監視する、という節があります。

挙げられているのは CNI Metrics Helper です。サブネットの IP の在庫を監視でき、CloudWatch のアラームで通知も受けられる、とあります。ただし、アラームに使うメトリクスの名前や、実装の例は載っていません。

[click] では、これは Auto Mode でも使えるのでしょうか。検証のクラスターで確かめました。
-->

---
title: CNI Metrics Helper が読む相手
clicks: 2
---

<p class="lead">Helper は <em>aws-node の Pod</em> からメトリクスを読む。Auto Mode には、その Pod が無い</p>

<svg class="fig helper-fig" viewBox="0 0 760 250" role="img" aria-label="CNI Metrics Helper がメトリクスを読む相手の比較。これまでの VPC CNI では、Helper が API サーバーの proxy を通して、Node の上の aws-node の Pod の 61678 番のポートからメトリクスを読み、CloudWatch に送る。Auto Mode では、aws-node の DaemonSet はあるが Pod は 0 個で、ipamd は Node の中の systemd のサービスとして動く。61678 番のポートは connection refused になり、Helper が読む相手がいない">
  <defs>
    <marker id="helper-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <!-- これまでの VPC CNI -->
  <text class="head" x="0" y="22">これまでの VPC CNI</text>
  <rect class="box" x="0" y="62" width="130" height="56" rx="8" />
  <text class="box-t" x="65" y="90">Helper</text>
  <path class="flow" d="M130,90 H176" marker-end="url(#helper-arrow)" />
  <text class="flow-t is-left" x="0" y="50">API サーバーの proxy で読む</text>
  <rect class="node" x="180" y="36" width="180" height="150" rx="10" />
  <text class="node-t" x="194" y="58">Node</text>
  <rect class="pod" x="194" y="68" width="152" height="64" rx="8" />
  <text class="pod-t" x="270" y="90">aws-node の Pod</text>
  <text class="pod-m" x="270" y="114">ipamd :61678</text>
  <text class="node-m" x="270" y="150">VPC CNI の DaemonSet</text>
  <text class="node-m" x="270" y="170">ipamd が ENI と IP を管理</text>
  <path class="flow" d="M65,118 V164" marker-end="url(#helper-arrow)" />
  <rect class="box" x="0" y="168" width="130" height="50" rx="8" />
  <text class="box-t" x="65" y="193">CloudWatch</text>
  <!-- Auto Mode -->
  <g v-click="1">
    <text class="head is-red" x="400" y="22">Auto Mode</text>
    <rect class="box" x="400" y="62" width="130" height="56" rx="8" />
    <text class="box-t" x="465" y="90">Helper</text>
    <path class="flow is-ng" d="M530,90 H566" />
    <path class="ng" d="M542,80 l16,20 m0,-20 l-16,20" />
    <text class="flow-t is-red" x="465" y="140">connection refused</text>
    <rect class="node" x="580" y="36" width="180" height="150" rx="10" />
    <text class="node-t" x="594" y="58">Node</text>
    <rect class="pod is-none" x="594" y="66" width="152" height="50" rx="8" />
    <text class="pod-t is-none" x="670" y="82">aws-node の Pod</text>
    <text class="pod-t is-none" x="670" y="102">0 個</text>
    <rect class="svc" x="594" y="124" width="152" height="52" rx="8" />
    <text class="svc-t" x="670" y="142">ipamd.service</text>
    <text class="svc-m" x="670" y="162">systemd のサービス</text>
  </g>
  <text v-click="2" class="res" x="400" y="232">Helper を入れても、値は出ない</text>
</svg>

<div class="refs">

参考: [Amazon VPC CNI](https://docs.aws.amazon.com/eks/latest/best-practices/vpc-cni.html) / [cni-metrics-helper (aws/amazon-vpc-cni-k8s)](https://github.com/aws/amazon-vpc-cni-k8s/blob/master/cmd/cni-metrics-helper/README.md) / [Learn about VPC Networking and Load Balancing in EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html)

</div>

<style>
.helper-fig { margin-top: 0.4rem; }
.helper-fig .head { fill: var(--theme-gray-700); font-size: 20px; font-weight: 700; }
.helper-fig .head.is-red { fill: var(--theme-red); }
.helper-fig .box { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.helper-fig .box-t { fill: var(--theme-text); font-size: 17px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.helper-fig .node { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; }
.helper-fig .node-t { fill: var(--theme-navy); font-size: 15px; font-weight: 700; }
.helper-fig .pod { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.helper-fig .pod.is-none { fill: #fff; stroke: var(--theme-gray-400); stroke-width: 1.5; stroke-dasharray: 6 4; }
.helper-fig .pod-t { fill: var(--theme-red); font-size: 15px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.helper-fig .pod-t.is-none { fill: var(--theme-gray-500); font-size: 14px; }
.helper-fig .pod-m, .helper-fig .svc-t { font-size: 14px; text-anchor: middle; dominant-baseline: central; font-family: var(--slidev-code-font-family, monospace); }
.helper-fig .pod-m { fill: var(--theme-gray-700); }
.helper-fig .node-m { fill: var(--theme-gray-700); font-size: 13px; text-anchor: middle; dominant-baseline: central; }
.helper-fig .svc { fill: var(--theme-navy); }
.helper-fig .svc-t { fill: #fff; font-weight: 700; }
.helper-fig .svc-m { fill: #fff; font-size: 13px; text-anchor: middle; dominant-baseline: central; }
.helper-fig .flow { fill: none; stroke: var(--theme-gray-700); stroke-width: 2; }
.helper-fig .flow.is-ng { stroke: var(--theme-gray-400); stroke-dasharray: 5 4; }
.helper-fig .ng { fill: none; stroke: var(--theme-red); stroke-width: 3.5; stroke-linecap: round; }
.helper-fig .flow-t { fill: var(--theme-gray-700); font-size: 13px; text-anchor: middle; }
.helper-fig .flow-t.is-left { text-anchor: start; }
.helper-fig .flow-t.is-red { fill: var(--theme-red); font-size: 14px; font-weight: 700; font-family: var(--slidev-code-font-family, monospace); }
.helper-fig .res { fill: var(--theme-red); font-size: 20px; font-weight: 700; }
</style>

<!--
CNI Metrics Helper の仕組みです。aws-node は VPC CNI の DaemonSet の名前で、これまでの VPC CNI では Node ごとに aws-node の Pod が動いています。その中の ipamd が ENI と IP を管理し、61678 番のポートでメトリクスを出します。Helper は API サーバーの proxy を通してそれを読み、CloudWatch に送ります。

[click] Auto Mode のクラスターで確かめました。aws-node の DaemonSet はありますが、Pod は 1 つもありません。Auto Mode の Node では、ipamd は Pod ではなく、Node の中の systemd のサービスとして動いています。Node の 61678 番のポートを読もうとすると、connection refused になりました。

[click] 読む相手の Pod が無いので、Helper を入れても値は出ません。Auto Mode のドキュメントにも、これまでの VPC CNI の設定は Auto Mode には当てはまらない、とあります。

未確認: ipamd が systemd のサービスとして動くことは、検証のクラスターの Node で見た結果。AWS のドキュメントには書かれていない。
-->

---
title: 使えたとしても見るものが違う
clicks: 1
---

<div class="grid-side">
<SubnetGrid scene="secondary" label="サブネットのマスの図。赤いマスは Node が持つ IP で、CNI Metrics Helper が数えるのはこの部分。白いマスはサブネットの空きで、知りたいのはこちら" />
<div class="side">
  <p class="side-h">CNI Metrics Helper が数える</p>
  <p class="side-p">Node が持つ IP とその上限</p>
  <p class="side-m"><code>totalIPAddresses</code> <code>maxIPAddresses</code> <code>eniAllocated</code></p>
  <p class="side-h">知りたい</p>
  <p class="side-p is-gray">サブネットの空き</p>
  <p v-click="1" class="side-k">空きを知るには、<em>API を自分で読む</em>か、<br><em>VPC IPAM</em> を使う</p>
</div>
</div>

<div class="refs">

参考: [cni-metrics-helper (aws/amazon-vpc-cni-k8s)](https://github.com/aws/amazon-vpc-cni-k8s/blob/master/cmd/cni-metrics-helper/README.md)

</div>

<style>
.slidev-layout .grid-side .side-m { margin-top: -0.5rem; font-size: 0.8rem; }
.slidev-layout .grid-side .side-p.is-gray { border-left-color: var(--theme-gray-400); }
.slidev-layout .grid-side .side-k { margin-top: 1.4rem; }
</style>

<!--
もう 1 つ分かったことがあります。Helper が出すメトリクスは、Node が確保した IP の数や、その上限です。図では赤いマスの部分です。

知りたいのは、サブネットがあと何個空いているか、つまり白いマスの数です。Helper が使えたとしても、見るものが違います。

[click] サブネットの空きを知る方法は、API を自分で読んでメトリクスにするか、VPC IPAM を使うかに絞られます。ほかの手がかりも含めて、5 つの方法を比べました。
-->

---
title: 5 つの方法を気づける時期で比べる
clicks: 6
---

<svg class="fig cmp-fig" viewBox="0 0 760 272" role="img" aria-label="空きの IP を知る 5 つの方法を、IP が足りなくなる前に気づけるかで並べた図。足りなくなる前に気づけるのは、API を定期的に読む方法 (空きの数が分かる) と、VPC IPAM (使用中の割合が分かり、使用中の IP ごとに課金される)。監視の SaaS の AWS 連携は、サブネットの空きの数が取れなかった。足りなくなったあとに分かるのは、Kubernetes のイベント (IP が取れなかったあとに出る) と、EKS のクラスターの health (検知に最大 3 時間)。選んだのは API を定期的に読む方法">
  <defs>
    <marker id="cmp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <path class="axis" d="M0,34 H754" marker-end="url(#cmp-arrow)" />
  <text class="axis-t" x="0" y="20">空きが減っていく</text>
  <path class="limit" d="M488,6 V270" />
  <text class="limit-t" x="498" y="20">IP が足りなくなる</text>
  <!-- 前に気づける -->
  <g v-click="1" :class="{ 'is-pick': $clicks >= 6 }">
    <rect class="card" x="0" y="52" width="232" height="108" rx="10" />
    <text class="card-t" x="16" y="80">API を定期的に読む</text>
    <text class="card-m" x="16" y="108">describe-subnets</text>
    <text class="card-d" x="16" y="138">空きの数が分かる</text>
  </g>
  <g v-click="2">
    <rect class="card" x="244" y="52" width="232" height="108" rx="10" />
    <text class="card-t" x="260" y="80">VPC IPAM</text>
    <text class="card-d" x="260" y="108">使用中の割合が分かる</text>
    <text class="card-d" x="260" y="138">使用中の IP ごとに課金</text>
  </g>
  <g v-click="3">
    <rect class="card is-none" x="244" y="176" width="232" height="88" rx="10" />
    <text class="card-t" x="260" y="206">SaaS の AWS 連携</text>
    <text class="card-d" x="260" y="238">空きの数が取れなかった</text>
  </g>
  <!-- あとで分かる -->
  <g v-click="4">
    <rect class="card is-late" x="502" y="52" width="258" height="108" rx="10" />
    <text class="card-t" x="518" y="80">Kubernetes のイベント</text>
    <text class="card-d" x="518" y="108">IP が取れなかった</text>
    <text class="card-d" x="518" y="138">あとに出る</text>
  </g>
  <g v-click="5">
    <rect class="card is-late" x="502" y="176" width="258" height="88" rx="10" />
    <text class="card-t" x="518" y="206">EKS のクラスターの health</text>
    <text class="card-d" x="518" y="238">検知に最大 3 時間</text>
  </g>
  <g v-click="6">
    <path class="pick-a" d="M116,168 l-9,14 h18 z" />
    <text class="pick-t" x="116" y="210">これにした</text>
  </g>
</svg>

<div class="refs">

参考: [IPAM resource utilization metrics](https://docs.aws.amazon.com/vpc/latest/ipam/cloudwatch-ipam-res-util.html) / [Troubleshoot problems with Amazon EKS clusters and nodes](https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html)

</div>

<style>
.cmp-fig { margin-top: 0.2rem; }
.cmp-fig .axis { fill: none; stroke: var(--theme-gray-700); stroke-width: 2; }
.cmp-fig .axis-t { fill: var(--theme-gray-700); font-size: 14px; }
.cmp-fig .limit { fill: none; stroke: var(--theme-red); stroke-width: 2.5; stroke-dasharray: 7 5; }
.cmp-fig .limit-t { fill: var(--theme-red); font-size: 15px; font-weight: 700; }
.cmp-fig .card { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; transition: stroke 0.3s var(--theme-ease-out); }
.cmp-fig .card.is-none { stroke-dasharray: 6 4; fill: var(--theme-gray-50); }
.cmp-fig .card.is-late { fill: var(--theme-red-soft); stroke: var(--theme-red-300); }
.cmp-fig .card-t { fill: var(--theme-text); font-size: 18px; font-weight: 700; }
.cmp-fig .card-m { fill: var(--theme-gray-700); font-size: 15px; font-family: var(--slidev-code-font-family, monospace); }
.cmp-fig .card-d { fill: var(--theme-gray-700); font-size: 15px; }
.cmp-fig .is-pick .card { stroke: var(--theme-red); stroke-width: 4; }
.cmp-fig .is-pick .card-t { fill: var(--theme-red); }
.cmp-fig .pick-t { fill: var(--theme-red); font-size: 20px; font-weight: 700; text-anchor: middle; }
.cmp-fig .pick-a { fill: var(--theme-red); }
</style>

<!--
5 つの方法を、IP が足りなくなる前に気づけるかで並べます。左から右へ、空きが減っていきます。赤い線が、IP が足りなくなる時点です。

[click] 1 つ目は API を定期的に読む方法です。describe-subnets を読んで、空きの数をメトリクスとして送ります。空きの数そのものが分かります。

[click] 2 つ目は VPC IPAM です。サブネットごとのメトリクスがあります。取れるのは使用中の割合です。サブネットの大きさは決まっているので、空きの数に読み替えられます。Advanced の料金は使用中の IP ごとにかかります。

[click] 3 つ目は監視の SaaS の AWS 連携です。サブネットの情報は届いていましたが、空きの IP の数がありませんでした。

[click] 4 つ目は Kubernetes のイベントです。Pod に IP を割り当てられなかった、というイベントが出ます。ただし、出るのは足りなくなったあとです。

[click] 5 つ目は EKS のクラスターの health です。IP_NOT_AVAILABLE という項目があります。ただし、検知に最大 3 時間かかり、しきい値も選べません。

[click] 足りなくなる前に気づけるのは、左の 2 つです。VPC IPAM は使用中の IP ごとに料金がかかるので、1 つ目の方法にしました。

未確認: IPAM のメトリクスが出る間隔は、ドキュメントに書かれていない。IP_NOT_AVAILABLE の説明は「クラスターの管理の操作に使う IP が足りない」で、Pod の IP が足りないことを指すとは書かれていない。
-->

---
title: 定期的に読んでメトリクスとして送る
clicks: 2
---

<p class="lead">空きの数を <em>5 分ごと</em>に読み、<em>サブネットごと</em>のメトリクスにする</p>

<svg class="fig flow-fig" viewBox="0 0 760 232" role="img" aria-label="監視の流れ。スケジュールが 5 分ごとに Lambda を動かす。Lambda は EC2 の API の describe-subnets でサブネットごとの空きの数を読み、監視の SaaS にメトリクスとして送る。アラートは、2 回続けてしきい値を下回ったらチャットに知らせる">
  <defs>
    <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="box" x="0" y="20" width="150" height="84" rx="10" />
  <text class="box-t" x="75" y="52">スケジュール</text>
  <text class="box-d" x="75" y="80">5 分ごと</text>
  <path class="flow" d="M150,62 H196" marker-end="url(#flow-arrow)" />
  <rect class="box is-red" x="200" y="20" width="150" height="84" rx="10" />
  <text class="box-t is-red" x="275" y="62">Lambda</text>
  <path class="flow" d="M262,104 V146" marker-end="url(#flow-arrow)" />
  <path class="flow" d="M288,148 V106" marker-end="url(#flow-arrow)" />
  <rect class="box" x="170" y="150" width="210" height="78" rx="10" />
  <text class="box-m" x="275" y="180">describe-subnets</text>
  <text class="box-d" x="275" y="206">サブネットごとの空きの数</text>
  <g v-click="1">
    <path class="flow" d="M350,62 H396" marker-end="url(#flow-arrow)" />
    <rect class="box" x="400" y="20" width="150" height="84" rx="10" />
    <text class="box-t" x="475" y="52">監視の SaaS</text>
    <text class="box-d" x="475" y="80">メトリクス</text>
  </g>
  <g v-click="2">
    <path class="flow" d="M550,62 H596" marker-end="url(#flow-arrow)" />
    <rect class="box" x="600" y="20" width="160" height="84" rx="10" />
    <text class="box-t" x="680" y="52">アラート</text>
    <text class="box-d" x="680" y="80">チャットに知らせる</text>
    <text class="cond" x="680" y="134">2 回続けて</text>
    <text class="cond" x="680" y="158">しきい値を下回ったら</text>
  </g>
</svg>

<style>
.flow-fig { margin-top: 0.8rem; }
.flow-fig .box { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.flow-fig .box.is-red { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.flow-fig .box-t { fill: var(--theme-text); font-size: 18px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.flow-fig .box-t.is-red { fill: var(--theme-red); }
.flow-fig .box-d { fill: var(--theme-gray-700); font-size: 15px; text-anchor: middle; dominant-baseline: central; }
.flow-fig .box-m { fill: var(--theme-text); font-size: 16px; font-weight: 700; text-anchor: middle; dominant-baseline: central; font-family: var(--slidev-code-font-family, monospace); }
.flow-fig .flow { fill: none; stroke: var(--theme-gray-700); stroke-width: 2; }
.flow-fig .cond { fill: var(--theme-red); font-size: 15px; font-weight: 700; text-anchor: middle; }
</style>

<!--
選んだ方法の流れです。

スケジュールで、5 分ごとに Lambda を動かします。Lambda は describe-subnets を読み、サブネットごとの空きの数を取ります。

[click] それを監視の SaaS にメトリクスとして送ります。サブネットごとに分けて送るので、1 つの AZ だけ減っても分かります。

[click] アラートは 2 回続けてしきい値を下回ったら、チャットに知らせます。

未確認: この構成は案の段階で、発表の時点で動いているかは確かめていない。
-->

---
title: しきい値は Node 1 台が取る数から決める
clicks: 2
---

<p class="lead">次の Node が <em>IP を取れるか</em>で考える</p>

<svg class="fig th-fig" viewBox="0 0 760 232" role="img" aria-label="サブネットの空きの IP の数のしきい値。Node 1 台が取る IP は m5.xlarge で 39 個。空きが 40 個を下回ると critical で、次の Node が IP を取れなくなりうる。80 個を下回ると warning で、Node 2 台分を切る。Node が寄った AZ c の 54 個は warning に入る">
  <!-- Node 1 台分と 2 台分 -->
  <path class="brace" d="M20,104 v-8 h112 v8" />
  <text class="brace-t" x="76" y="86">Node 1 台分</text>
  <g v-click="1">
    <path class="brace" d="M20,62 v-8 h227 v8" />
    <text class="brace-t" x="133" y="44">Node 2 台分</text>
    <text class="why" x="290" y="46">Node の入れ替えは 1 台増えてから 1 台減る</text>
    <text class="why" x="290" y="70">増設と重なると 2 台分が要る</text>
  </g>
  <!-- 空きの数 -->
  <rect class="zone is-ok" x="20" y="112" width="720" height="50" rx="6" />
  <rect v-click="1" class="zone is-warn" x="135" y="112" width="115" height="50" />
  <rect class="zone is-crit" x="20" y="112" width="115" height="50" rx="6" />
  <text class="zone-t is-white" x="77" y="137">critical</text>
  <text v-click="1" class="zone-t" x="192" y="137">warning</text>
  <text class="tick" x="20" y="184">0</text>
  <text class="tick" x="135" y="184">40</text>
  <text v-click="1" class="tick" x="250" y="184">80</text>
  <text class="tick" x="740" y="184">251</text>
  <text class="axis" x="740" y="102">サブネットの空きの IP (個)</text>
  <!-- 実測の値 -->
  <g v-click="2">
    <path class="mark" d="M175,166 l-8,14 h16 z" />
    <text class="mark-t" x="175" y="202">54</text>
    <text class="mark-d" x="200" y="222">Node が寄った AZ c は warning に入る</text>
  </g>
</svg>

<style>
.th-fig { margin-top: 0.4rem; }
.th-fig .brace { fill: none; stroke: var(--theme-navy); stroke-width: 1.8; }
.th-fig .brace-t { fill: var(--theme-navy); font-size: 16px; font-weight: 700; text-anchor: middle; }
.th-fig .why { fill: var(--theme-gray-700); font-size: 15px; }
.th-fig .zone.is-ok { fill: #fff; stroke: var(--theme-gray-300); stroke-width: 1.5; }
.th-fig .zone.is-warn { fill: var(--theme-red-100); }
.th-fig .zone.is-crit { fill: var(--theme-red); }
.th-fig .zone-t { fill: var(--theme-red-700); font-size: 16px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.th-fig .zone-t.is-white { fill: #fff; }
.th-fig .tick { fill: var(--theme-gray-700); font-size: 15px; font-weight: 700; text-anchor: middle; }
.th-fig .axis { fill: var(--theme-muted); font-size: 13px; text-anchor: end; }
.th-fig .mark { fill: var(--theme-text); }
.th-fig .mark-t { fill: var(--theme-text); font-size: 20px; font-weight: 700; text-anchor: middle; }
.th-fig .mark-d { fill: var(--theme-gray-700); font-size: 15px; }
</style>

<!--
しきい値は割合ではなく Node 1 台が取る IP の数から決めます。考えるのは、次の Node が IP を取れるかです。

Node 1 台が取る IP は m5.xlarge で 39 個でした。空きが 40 個を下回ると、次の Node を起動したときに IP が取れなくなるおそれがあります。ここを critical にします。

[click] warning は 2 台分の 80 個です。Node の入れ替えでは、新しい Node が 1 台増えてから、古い Node が 1 台減ります。そこに増設が重なると、2 台分が要るからです。

[click] Node が寄っていた AZ c の 54 個は warning に入ります。最初に気づいた状態は、アラートで知らせてほしい状態でした。

未確認: 40 個と 80 個は案の値で、運用しながら見直す前提。
-->
