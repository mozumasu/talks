---
layout: section
appendix: true
toc: Appendix
---

# Appendix

---
title: aws-node とは
clicks: 2
---

<p class="lead">これまでの EKS で Pod に IP を配る <em>VPC CNI の DaemonSet</em></p>

<svg class="fig awsnode-fig" viewBox="0 0 760 256" role="img" aria-label="aws-node の役割。Node ごとに aws-node の Pod が 1 つ動き、その中で ipamd が動く。ipamd は Node の ENI を管理し、配れる IP や prefix を warm pool として持つ。Pod が増えると kubelet が CNI binary を呼び、CNI binary が ipamd に空きの IP を聞く">
  <defs>
    <marker id="awsnode-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="context-stroke" />
    </marker>
  </defs>
  <rect class="node" x="0" y="0" width="470" height="250" rx="12" />
  <text class="node-t" x="18" y="28">Node</text>
  <rect class="pod" x="180" y="44" width="150" height="170" rx="10" />
  <text class="pod-t" x="255" y="68">aws-node の Pod</text>
  <text class="pod-m" x="255" y="94">DaemonSet</text>
  <text class="pod-m" x="255" y="114">Node ごとに 1 つ</text>
  <rect class="ipamd" x="194" y="142" width="122" height="54" rx="8" />
  <text class="ipamd-t" x="255" y="169">ipamd</text>
  <text class="term" x="500" y="24">aws-node</text>
  <text class="desc" x="500" y="48">VPC CNI の DaemonSet の名前</text>
  <g v-click="1">
    <rect class="eni" x="360" y="56" width="96" height="150" rx="8" />
    <text class="eni-t" x="408" y="76">ENI</text>
    <rect class="ip is-node" x="372" y="92" width="34" height="28" rx="5" />
    <rect class="ip is-pod" x="412" y="92" width="34" height="28" rx="5" />
    <rect class="ip is-pod" x="372" y="128" width="34" height="28" rx="5" />
    <rect class="ip is-warm" x="412" y="128" width="34" height="28" rx="5" />
    <rect class="ip is-warm" x="372" y="164" width="34" height="28" rx="5" />
    <rect class="ip is-warm" x="412" y="164" width="34" height="28" rx="5" />
    <path class="flow" d="M316,169 H356" marker-end="url(#awsnode-arrow)" />
    <text class="flow-t" x="408" y="228">warm pool を持つ</text>
    <text class="term" x="500" y="100">ipamd</text>
    <text class="desc" x="500" y="124">Node の ENI を管理する</text>
    <text class="desc" x="500" y="146">IP や prefix の warm pool を持つ</text>
  </g>
  <g v-click="2">
    <rect class="box" x="18" y="52" width="120" height="46" rx="8" />
    <text class="box-t" x="78" y="75">kubelet</text>
    <path class="flow" d="M78,98 V146" marker-end="url(#awsnode-arrow)" />
    <text class="flow-t is-left" x="88" y="126">呼ぶ</text>
    <rect class="box" x="18" y="150" width="120" height="46" rx="8" />
    <text class="box-t" x="78" y="173">CNI binary</text>
    <path class="flow" d="M138,173 H190" marker-end="url(#awsnode-arrow)" />
    <text class="flow-t" x="100" y="228">空きの IP を聞く</text>
    <text class="term" x="500" y="198">CNI binary</text>
    <text class="desc" x="500" y="222">kubelet に呼ばれて</text>
    <text class="desc" x="500" y="244">Pod のネットワークを作る</text>
  </g>
</svg>

<ul v-click="1" class="ip-legend">
  <li><i class="is-node"></i>ENI 自身の IP</li>
  <li><i class="is-pod"></i>Pod に配った IP</li>
  <li><i class="is-spare"></i>warm pool の IP</li>
</ul>

<div class="refs">

出典: [Amazon VPC CNI (Amazon EKS Best Practices Guide)](https://docs.aws.amazon.com/eks/latest/best-practices/vpc-cni.html)

</div>

<style>
.awsnode-fig { margin-top: 0.4rem; }
.awsnode-fig .node { fill: #fff; stroke: var(--theme-navy); stroke-width: 2; }
.awsnode-fig .node-t { fill: var(--theme-navy); font-size: 17px; font-weight: 700; }
.awsnode-fig .pod { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 2; }
.awsnode-fig .pod-t { fill: var(--theme-red); font-size: 16px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.awsnode-fig .pod-m { fill: var(--theme-gray-700); font-size: 13px; text-anchor: middle; dominant-baseline: central; }
.awsnode-fig .ipamd { fill: var(--theme-navy); }
.awsnode-fig .ipamd-t { fill: #fff; font-size: 17px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.awsnode-fig .box { fill: #fff; stroke: var(--theme-gray-500); stroke-width: 1.5; }
.awsnode-fig .box-t { fill: var(--theme-text); font-size: 16px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.awsnode-fig .eni { fill: var(--theme-gray-50); stroke: var(--theme-gray-500); stroke-width: 1.5; }
.awsnode-fig .eni-t { fill: var(--theme-gray-700); font-size: 14px; font-weight: 700; text-anchor: middle; dominant-baseline: central; }
.awsnode-fig .ip.is-node { fill: var(--theme-navy); }
.awsnode-fig .ip.is-pod { fill: var(--theme-red); }
.awsnode-fig .ip.is-warm { fill: var(--theme-red-50); stroke: var(--theme-red); stroke-width: 1.5; stroke-dasharray: 4 3; }
.awsnode-fig .flow { fill: none; stroke: var(--theme-gray-700); stroke-width: 2; }
.awsnode-fig .flow-t { fill: var(--theme-gray-700); font-size: 13px; text-anchor: middle; }
.awsnode-fig .flow-t.is-left { text-anchor: start; dominant-baseline: central; }
.awsnode-fig .term { fill: var(--theme-red); font-size: 18px; font-weight: 700; }
.awsnode-fig .desc { fill: var(--theme-gray-700); font-size: 15px; }
</style>

<!--
aws-node は、これまでの EKS で Pod に IP を配ってきた VPC CNI の DaemonSet の名前です。Node ごとに aws-node の Pod が 1 つ動き、その中で ipamd が動きます。

[click] ipamd は Node の ENI を管理します。すぐ配れるように、IP や prefix を warm pool として持っておきます。

[click] Pod が増えると、kubelet が CNI binary を呼びます。CNI binary は ipamd に空きの IP を聞き、Pod のネットワークを作ります。

Auto Mode の検証のクラスターには、この aws-node の Pod がありませんでした。
-->

---
title: 参考にしたドキュメント
---

<ul class="ref-list">
  <li><a href="https://docs.aws.amazon.com/eks/latest/userguide/auto-networking.html" target="_blank" rel="noopener">Learn about VPC Networking and Load Balancing in EKS Auto Mode</a><span>既定の prefix、断片化したときの secondary IP、warm pool と cooldown、max pods の計算</span></li>
  <li><a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-class.html" target="_blank" rel="noopener">Create a Node Class for Amazon EKS</a><span>Node ごとに /28 を取ること、secondary IP を選んだときの違い</span></li>
  <li><a href="https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html" target="_blank" rel="noopener">Prefix mode for Linux (Amazon EKS Best Practices Guide)</a><span>/28 は連続したブロックであること、断片化</span></li>
  <li><a href="https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html" target="_blank" rel="noopener">Subnet CIDR blocks</a><span>サブネットごとに 5 個の IP が予約されること</span></li>
  <li><a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/co.html" target="_blank" rel="noopener">Specifications for Amazon EC2 compute optimized instances</a><span>c5a.large の ENI の数と、ENI あたりの IP の数</span></li>
  <li><a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html" target="_blank" rel="noopener">Subnet (Amazon EC2 API Reference)</a><span>AvailableIpAddressCount</span></li>
  <li><a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cloudwatch.html" target="_blank" rel="noopener">CloudWatch metrics for your VPCs</a><span>VPC のメトリクスの一覧</span></li>
  <li><a href="https://docs.aws.amazon.com/eks/latest/best-practices/ip-opt.html" target="_blank" rel="noopener">Optimizing IP address utilization (Amazon EKS Best Practices Guide)</a><span>IP の在庫の監視に CNI Metrics Helper を挙げていること</span></li>
  <li><a href="https://docs.aws.amazon.com/eks/latest/best-practices/vpc-cni.html" target="_blank" rel="noopener">Amazon VPC CNI (Amazon EKS Best Practices Guide)</a><span>aws-node と ipamd の役割</span></li>
  <li><a href="https://github.com/aws/amazon-vpc-cni-k8s/blob/master/cmd/cni-metrics-helper/README.md" target="_blank" rel="noopener">cni-metrics-helper (aws/amazon-vpc-cni-k8s)</a><span>Helper が読む相手と、出すメトリクス</span></li>
  <li><a href="https://docs.aws.amazon.com/vpc/latest/ipam/cloudwatch-ipam-res-util.html" target="_blank" rel="noopener">IPAM resource utilization metrics</a><span>SubnetIPUsage</span></li>
  <li><a href="https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html" target="_blank" rel="noopener">Troubleshoot problems with Amazon EKS clusters and nodes</a><span>IP_NOT_AVAILABLE と、検知にかかる時間</span></li>
</ul>

<style>
/* 1 枚に収めるために 2 列にする */
.slidev-layout .ref-list { margin: 0.2rem 0 0; padding: 0; list-style: none; columns: 2; column-gap: 2rem; }
.slidev-layout .ref-list li { margin: 0 0 0.7rem; padding: 0; font-size: 0.8rem; line-height: 1.4; break-inside: avoid; }
.slidev-layout .ref-list li::before { content: none; }
.slidev-layout .ref-list li span { display: block; color: var(--theme-gray-700); font-size: 0.72rem; }
</style>
