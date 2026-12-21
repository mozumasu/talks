---
layout: section
title: '05'
toc: 確かめる
---

# 確かめる

---
title: 手元で出力を見る
---

<div class="term">
<div class="term-bar"><span></span><span></span><span></span></div>

```sh
helm template web ./chart                      # 出力を見る
helm template web ./chart -f values-stg.yaml   # 環境の values を重ねる
helm template web ./chart --debug              # 壊れた YAML もそのまま出す
helm lint ./chart                              # 書き方を点検する
```

</div>

<dl class="checks">
  <div v-click><dt>直す前と後の出力を比べる</dt><dd>空白の違いも見たいので、<code>cmp</code> で完全に一致するかを見る</dd></div>
  <div v-click><dt>通らない分岐も出してみる</dt><dd>どの環境も使っていない <code>if</code> は、有効にする values を重ねて出す</dd></div>
</dl>

<div class="refs">

参考: [Helm ドキュメント「Debugging Templates」](https://helm.sh/docs/chart_template_guide/debugging/)

</div>

---
title: 書き方まとめ
---

<table class="cheat" v-pre>
<tbody>
  <tr><th>書き方</th><th>すること</th></tr>
  <tr><td><code>{{ .Values.name }}</code></td><td>values.yaml の値で穴を埋める</td></tr>
  <tr><td><code>{{ .Values.name | upper | quote }}</code></td><td>左の結果を、右の関数に渡す</td></tr>
  <tr><td><code>{{ if }} … {{ end }}</code></td><td>条件が真のときだけ出す</td></tr>
  <tr><td><code>{{ dig "a" "b" 0 .Values.AsMap }}</code></td><td>途中のキーが無ければ、既定値 (ここでは 0) を返す</td></tr>
  <tr><td><code>{{ with }} … {{ end }}</code></td><td><code>.</code> の指す先を変える</td></tr>
  <tr><td><code>{{ range }} … {{ end }}</code></td><td>要素の数だけ繰り返す。中では <code>.</code> が要素になる</td></tr>
  <tr><td><code>$</code> / <code>$x := …</code></td><td>いちばん外の <code>.</code> / 自分で作る変数</td></tr>
  <tr><td><code>{{-</code> / <code>-}}</code></td><td>左 / 右の空白と改行を消す</td></tr>
  <tr><td><code>define</code> / <code>include</code></td><td>かたまりに名前を付ける / 呼び出す</td></tr>
</tbody>
</table>

<p class="lesson">迷ったら <code>helm template</code> で出して、<em>1 行ずつ</em>読む</p>
