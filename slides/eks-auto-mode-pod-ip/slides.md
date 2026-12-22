---
theme: partnerprop
title: 空きは 210 個、/28 は 0 個 EKS Auto Mode と Pod の IP
# 登壇するイベントと日付が決まるまでは、ビルドも一覧への掲載もしない
draft: true
info: |
  空きは 210 個、/28 は 0 個
  EKS Auto Mode と Pod の IP
# 会社のテーマは CI から読めないので、手元のビルド結果 (prebuilt/) を配信する
prebuilt: true
# 会社のマーク (public/favicon.png)。--base 付きで配信するので相対パスで書く
favicon: favicon.png
addons:
  - slidev-addon-partnerprop
layout: cover
variant: talk
subtitle: mozumasu
avatar: https://github.com/mozumasu.png
---

::title::

空きは *210 個*、<br>*/28* は *0 個*<br>Auto Mode の IP

<!--
「空きは 210 個、/28 は 0 個」という題でお話しします。EKS の Auto Mode で、Pod の IP がどう割り当てられるかの話です。
-->

---
layout: profile
title: 自己紹介
image: https://github.com/mozumasu.png
name: mozumasu
affiliation: SRE / PartnerProp, Inc.
links:
  - { label: 'X: @mozumasu', url: 'https://x.com/mozumasu', icon: x-logo }
  - { label: 'GitHub: mozumasu', url: 'https://github.com/mozumasu', icon: github-logo }
---

- **Environment** macOS / WezTerm / Neovim / macSKK
- **CAREER** SES → フリーランス → Platform SRE → Embedded SRE

<!--
mozumasu です。SRE をしています。
-->

---
layout: toc
title: 今日話すこと
---

<!--
今日は 4 つの順に話します。

Fargate のクラスターを Auto Mode の Node に移す検証で、IP が思ったより減ることに気づきました。まずその数を見ます。次に、prefix で取るはずの IP が 1 個ずつ取られていた理由を調べます。そのあと、AZ の偏りと移行の途中の話をして、最後に空きの IP の監視を決めるまでを話します。
-->

---
src: ./pages/01-fewer-ips.md
---

---
src: ./pages/02-prefix-or-secondary.md
---

---
src: ./pages/03-skew.md
---

---
src: ./pages/04-monitoring.md
---

---
title: まとめ
---

<NumberedList>

1. Auto Mode の Node は Pod の数より*多く* IP を持つ
2. 空きの*数*があっても、*連続した /28* が無ければ 1 個ずつ取る
3. 空きは*サブネットごと*に見て、しきい値は *Node 1 台分*から決める

</NumberedList>

<style>
/* 項目の間をあけ、文字を本文より大きくする */
.numbered-list { margin-top: 2.6rem; }
.numbered-list li { margin-bottom: 2.4rem; font-size: 1.5rem; }
</style>

<!--
まとめです。

1 つ目。Auto Mode の Node は Pod の数より多く IP を持ちます。今回の検証では 15 個ほど多く持っていました。

2 つ目。空きの数があっても、連続した /28 が無ければ、IP を 1 個ずつ取る形に切り替わります。

3 つ目。空きはサブネットごとに見ます。しきい値は Node 1 台が取る IP の数から決めます。
-->

---
layout: end
message: Thank you for listening!
---

---
src: ./pages/05-appendix.md
---
