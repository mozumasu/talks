---
layout: section
title: '03'
toc: 空白を消す
---

# 空白を消す

---
title: ハイフンは、空白と改行を消す
clicks: 2
---

<TplRun name="ws" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Flow Control」](https://helm.sh/docs/chart_template_guide/control_structures/)

</div>

---
title: 消しすぎると、リソースがくっつく
clicks: 1
---

<TplRun name="glue" :at="$clicks" />

<p v-click="1" class="lesson">ハイフンを足す前に、<em>次に出る行</em>を見る</p>
