---
theme: partnerprop
title: そうだ、EKSをAuto Modeに移行しよう!
date: 2026-12-17
event: Kubernetes Novice Tokyo #43
info: |
  そうだ、EKSをAuto Modeに移行しよう!
  Kubernetes Novice Tokyo #43
# 会社のテーマは CI から読めないので、手元のビルド結果 (prebuilt/) を配信する
prebuilt: true
# 発表まで一覧に載せない
# 会社のマーク (public/favicon.png)。--base 付きで配信するので相対パスで書く
favicon: favicon.png
addons:
  - slidev-addon-partnerprop
layout: cover
variant: talk
subtitle: mozumasu
avatar: https://github.com/mozumasu.png
tagline: Kubernetes Novice Tokyo #43
taglineNote: "2026.12.17\n@Abema Towers"
---

::title::

そうだ、<br>*EKS*を*Auto Mode*に<br>移行しよう!

---
layout: profile
title: 自己紹介
image: https://github.com/mozumasu.png
name: mozumasu
affiliation: SRE / PartnerProp, Inc.
links:
  - { label: 'X: @mozumasu', url: 'https://x.com/mozumasu', icon: x-logo }
  - { label: 'GitHub: mozumasu', url: 'https://github.com/mozumasu', icon: github-logo }
qr: https://talks.mozumasu.com/eks-auto-mode/
---

<figure class="tama">
  <img :src="$asset('tamazarashi.gif')" alt="自作キーボードの小さな画面で、タマザラシのドット絵が動いている">
  <figcaption>キーボードにタマザラシを住まわせてます</figcaption>
</figure>

<style>
.slidev-layout .tama { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 0.75rem; }
.slidev-layout .tama img { width: 24rem; border-radius: 0.75rem; }
.slidev-layout .tama figcaption { font-size: 1.25rem; font-weight: 700; color: var(--theme-text); }
</style>

---
layout: toc
title: 今日話すこと
---

---
src: ./pages/01-what-is-auto-mode.md
---

---
src: ./pages/02-why-migrate.md
---

---
src: ./pages/03-how.md
---

---
title: まとめ
---

<!-- 本編で話したことから言える学び -->

<NumberedList>
<v-clicks>

1. Pod の行き先は*作るとき*に決まる。注釈 1 つで、1 つずつ*移して戻せる*
2. Node が見えると、*決めることが増える*。移行の前に 1 つずつ決める
3. Node を分け合うので、*requests / limits と入れ替わり*への備えが大事
4. まず dev で*決めたことを試す*。止まる順番は、試して初めて分かる

</v-clicks>
</NumberedList>

<style>
/* 項目の間をあけ、文字を本文より大きくする */
.numbered-list { margin-top: 1.5rem; }
.numbered-list li { margin-bottom: 1.1rem; font-size: 1.35rem; }
</style>

---
layout: end
message: Thank you for listening!
---

---
src: ./pages/05-appendix.md
---
