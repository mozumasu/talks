---
layout: section
title: '01'
toc: 穴を埋める
---

# 穴を埋める

---
title: 環境ごとに YAML をコピーすると
clicks: 2
---

<!-- 0: 3 つの YAML / 1: 違う行だけ目立たせる / 2: 共通の行を直すと、prod だけ直し忘れる -->
<div class="copies" :class="{ 'is-diff': $clicks === 1, 'is-fix': $clicks >= 2 }">
  <div v-for="e in [{ env: 'dev', n: 1, limit: 5 }, { env: 'stg', n: 2, limit: 5 }, { env: 'prod', n: 3, limit: 3 }]" :key="e.env" class="copy">
    <p>{{ e.env }}/deployment.yaml</p>
    <pre><span>kind: Deployment</span><span>metadata:</span><span class="diff">  name: web-{{ e.env }}</span><span>spec:</span><span class="diff">  replicas: {{ e.n }}</span><span class="same" :class="{ 'is-stale': $clicks >= 2 && e.limit === 3 }">  revisionHistoryLimit: {{ $clicks >= 2 ? e.limit : 3 }}</span></pre>
    <b v-if="$clicks >= 2 && e.limit === 3" class="copy-miss">直し忘れ</b>
  </div>
</div>

<p class="copies-say">
<span v-if="$clicks === 0">環境の数だけ、ほぼ同じ YAML ができる</span>
<span v-else-if="$clicks === 1">違うのは <em>2 行</em>だけ</span>
<span v-else>共通の行を直すたびに 3 か所。<em>1 つ直し忘れる</em>と、環境ごとにずれていく</span>
</p>

---
title: 違うところだけを穴にする
clicks: 3
---

<TplRun name="values" :at="$clicks" />

---
title: . (ドット) の中身
---

<p class="lead">テンプレートは <code>.</code> という 1 つの入れ物から、値を取り出す</p>

<div class="dot">
  <div class="dot-root" role="img" aria-label="ドット"></div>
  <dl>
    <div v-click><dt><code>.Values</code></dt><dd>values.yaml と、<code>-f</code> や <code>--set</code> で渡した値</dd></div>
    <div v-click><dt><code>.Release</code></dt><dd>リリースの情報。<code>.Release.Name</code> は <code>helm install</code> で付けた名前</dd></div>
    <div v-click><dt><code>.Chart</code></dt><dd>Chart.yaml の中身。<code>.Chart.Name</code> など</dd></div>
    <div v-click class="dot-more"><dt>ほかに</dt><dd><code>.Subcharts</code> <code>.Files</code> <code>.Capabilities</code> <code>.Template</code></dd></div>
  </dl>
</div>

<div class="refs">

参考: [Helm ドキュメント「Built-in Objects」](https://helm.sh/docs/chart_template_guide/builtin_objects/)

</div>

---
title: 値を加工してから埋める
clicks: 4
---

<TplRun name="pipe" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Template Functions and Pipelines」](https://helm.sh/docs/chart_template_guide/functions_and_pipelines/)

</div>
