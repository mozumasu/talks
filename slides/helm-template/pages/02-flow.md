---
layout: section
title: '02'
toc: 分岐と繰り返し
---

# 分岐と繰り返し

---
title: if は、出すか出さないかを決める
clicks: 4
---

<TplRun name="if" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Flow Control」](https://helm.sh/docs/chart_template_guide/control_structures/)

</div>

---
title: 途中のキーが無いときは dig でたどる
clicks: 5
---

<TplRun name="dig" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Template Function List」](https://helm.sh/docs/chart_template_guide/function_list/)

</div>

---
title: with は、ドットの指す先を変える
clicks: 3
---

<TplRun name="with" :at="$clicks" />

---
title: range は、要素の数だけ繰り返す
clicks: 4
---

<TplRun name="rangeList" :at="$clicks" />

---
title: キーと値を変数で受け取る
clicks: 4
---

<TplRun name="rangeMap" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Variables」](https://helm.sh/docs/chart_template_guide/variables/)、[Go の text/template](https://pkg.go.dev/text/template)

</div>

---
title: range の中から外を読む
clicks: 4
---

<TplRun name="dollar" :at="$clicks" />

---
title: range を 2 重にする
clicks: 4
---

<TplRun name="nested" :at="$clicks" />
