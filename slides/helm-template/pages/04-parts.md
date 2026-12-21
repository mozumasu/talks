---
layout: section
title: '04'
toc: 部品にする
---

# 部品にする

---
title: 同じかたまりに名前を付けて呼ぶ
clicks: 4
---

<TplRun name="include" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Named Templates」](https://helm.sh/docs/chart_template_guide/named_templates/)

</div>

---
title: indent ではなく nindent を使う
clicks: 2
---

<TplRun name="indent" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Template Function List」](https://helm.sh/docs/chart_template_guide/function_list/)

</div>

---
title: toYaml は、values の一部をまるごと出す
clicks: 2
---

<TplRun name="toYaml" :at="$clicks" />

<div class="refs">

参考: [Helm ドキュメント「Template Function List」](https://helm.sh/docs/chart_template_guide/function_list/)

</div>
