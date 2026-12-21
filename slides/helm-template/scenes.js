// TplRun が 1 クリックずつ再生する場面。
// panes: 左に積むファイル (最後がテンプレート)。out: 最後まで読んだときの helm template の出力。
// steps: クリックごとの状態。
//   hl    ファイルの番号 → 目立たせる行 (0 始まり)
//   out   数なら out の先頭からその行数だけ出す。文字列ならその場面だけの出力
//   err   出力の下に出すエラー
//   panes ファイルの番号 → その場面だけ差し替える中身
//   fly   値が出力まで飛ぶ動き。text を from [ファイル, 行] から、出力の to 行へ。show は着いたときの文字
//   note  下に出す説明 (HTML)
// 出力とエラーは、helm template (v4) で確かめたものを書く。
// 出力は、helm template が足す # Source: の行と、--- の前の空行を省いている

const VALUES = 'values.yaml'
const TPL = 'templates/deployment.yaml'

const dollarWrong = `
ports:
{{- range .Values.ports }}
  - name: {{ .Values.app }}-{{ . }}
    port: {{ . }}
{{- end }}`

const wsLoose = `
env:
{{ if .Values.debug }}
  - name: LOG_LEVEL
{{ end }}
  - name: APP`

const wsLeft = `
env:
{{- if .Values.debug }}
  - name: LOG_LEVEL
{{- end }}
  - name: APP`

const wsBoth = `
env:
{{- if .Values.debug -}}
  - name: LOG_LEVEL
{{- end }}
  - name: APP`

const glueBad = `
{{- range .Values.names -}}
---
name: {{ . }}
{{- end }}`

export const scenes = {
  values: {
    panes: [
      { title: VALUES, code: `
name: web
replicas: 3` },
      { title: TPL, code: `
kind: Deployment
metadata:
  name: {{ .Values.name }}
spec:
  replicas: {{ .Values.replicas }}` },
    ],
    out: `
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3`,
    steps: [
      { out: 0, note: '<code>{{ }}</code> で囲んだところが<em>穴</em>。それ以外は、ただの文字' },
      { hl: { 1: [0, 1] }, out: 2, note: '穴のない行は、そのまま出力に写る' },
      { hl: { 0: [0], 1: [2] }, out: 3, fly: [{ text: 'web', from: [0, 0], to: 2 }], note: '<code>.Values.name</code> は、values.yaml の <code>name</code> を読む' },
      { hl: { 0: [1], 1: [3, 4] }, out: 5, fly: [{ text: '3', from: [0, 1], to: 4 }], note: '最後まで読むと、YAML が 1 つできあがる' },
    ],
  },

  pipe: {
    panes: [
      { title: VALUES, code: `
name: web
tag: ""` },
      { title: TPL, code: `
name: {{ .Values.name | upper | quote }}
tag: {{ .Values.tag | default "latest" }}` },
    ],
    out: `
name: "WEB"
tag: latest`,
    steps: [
      { out: 0, note: '<code>|</code> は、左の結果を右の関数に渡す<em>パイプ</em>' },
      { hl: { 0: [0], 1: [0] }, out: 0, note: '<code>.Values.name</code> を読む <span class="chain"><b>web</b></span>' },
      { hl: { 0: [0], 1: [0] }, out: 0, note: '<code>upper</code> が大文字にする <span class="chain">web → <b>WEB</b></span>' },
      { hl: { 0: [0], 1: [0] }, out: 1, fly: [{ text: 'web', show: '"WEB"', from: [0, 0], to: 0 }], note: '<code>quote</code> が引用符で囲む <span class="chain">web → WEB → <b>"WEB"</b></span>' },
      { hl: { 0: [1], 1: [1] }, out: 2, fly: [{ text: 'latest', from: [1, 1], to: 1 }], note: '<code>default</code> は、値が空のときの代わりを決める' },
    ],
  },

  if: {
    panes: [
      { title: VALUES, code: `
debug: true` },
      { title: TPL, code: `
env:
  - name: APP
    value: web
{{- if .Values.debug }}
  - name: LOG_LEVEL
    value: debug
{{- end }}` },
    ],
    out: `
env:
  - name: APP
    value: web
  - name: LOG_LEVEL
    value: debug`,
    steps: [
      { out: 0, note: '<code>if</code> から <code>end</code> までは、条件が真のときだけ出る' },
      { hl: { 1: [0, 1, 2] }, out: 3, note: 'ここまでは、そのまま写る' },
      { hl: { 0: [0], 1: [3] }, out: 3, note: '<code>.Values.debug</code> は true なので、中に進む' },
      { hl: { 1: [4, 5] }, out: 5, note: '中身が出る' },
      { panes: { 0: `
debug: false` }, hl: { 0: [0], 1: [3, 6] }, out: `
env:
  - name: APP
    value: web`, note: 'false にすると、<code>end</code> まで飛ばす<small>false、0、空文字、nil、空のリストや map が「偽」</small>' },
    ],
  },

  dig: {
    panes: [
      { title: VALUES, code: `
name: web` },
      { title: TPL, code: `
spec:
  port: {{ .Values.db.port }}` },
    ],
    out: `
spec:
  port: 5432`,
    steps: [
      { hl: { 0: [0] }, out: 0, note: 'values.yaml に <code>db</code> が<em>無い</em>とき' },
      { hl: { 1: [1] }, out: 0, err: `
Error: ... at <.Values.db.port>:
nil pointer evaluating
interface {}.port`, note: '途中のキーが無いと、<em>エラー</em>で止まる。出力は 1 行も出ない' },
      { hl: { 1: [1] }, panes: { 1: `
spec:
  port: {{ .Values.db.port | default 5432 }}` }, out: 0, err: `
Error: ... at <.Values.db.port>:
nil pointer evaluating
interface {}.port`, note: '<code>default</code> を足しても同じ。<code>default</code> に届く前に止まる' },
      { hl: { 1: [1] }, panes: { 1: `
spec:
  port: {{ dig "db" "port" 5432 .Values.AsMap }}` }, out: 2, note: '<code>dig</code> はキーを順にたどり、<mark>無ければ既定値を返す</mark>' },
      { hl: { 1: [1] }, panes: { 1: `
spec:
  port: {{ dig "db" "port" 5432 .Values.AsMap }}` }, out: 2, note: '<span class="parts"><code>dig</code><span class="is-key"><code>"db" "port"</code><i>たどるキー</i></span><span class="is-default"><code>5432</code><i>無いときの値</i></span><span class="is-map"><code>.Values.AsMap</code><i>探す先の map</i></span></span><small><code>dig</code> が受け取れるのは map だけ。<code>.Values</code> は Helm の独自の型なので、<code>.AsMap</code> で map に直して渡す</small>' },
      { hl: { 0: [2], 1: [1] }, panes: { 0: `
name: web
db:
  port: 3306`, 1: `
spec:
  port: {{ dig "db" "port" 5432 .Values.AsMap }}` }, out: `
spec:
  port: 3306`, fly: [{ text: '3306', from: [0, 2], to: 1 }], note: 'キーがあれば、その値が出る' },
    ],
  },

  with: {
    panes: [
      { title: VALUES, code: `
resources:
  cpu: 500m
  memory: 256Mi` },
      { title: TPL, code: `
{{- with .Values.resources }}
limits:
  cpu: {{ .cpu }}
  memory: {{ .memory }}
{{- end }}` },
    ],
    out: `
limits:
  cpu: 500m
  memory: 256Mi`,
    steps: [
      { out: 0, note: '<code>with</code> は、<code>.</code> が指す先を変える' },
      { hl: { 0: [0], 1: [0] }, out: 0, note: 'ここから <code>.</code> は <code>.Values.resources</code> を指す' },
      { hl: { 0: [1, 2], 1: [1, 2, 3] }, out: 3, fly: [{ text: '500m', from: [0, 1], to: 1 }, { text: '256Mi', from: [0, 2], to: 2 }], note: '中では <code>.cpu</code> と短く書ける' },
      { hl: { 1: [4] }, out: 3, note: '<code>end</code> で <code>.</code> は元に戻る<small>値が空なら、中身は出ない</small>' },
    ],
  },

  rangeList: {
    panes: [
      { title: VALUES, code: `
hosts:
  - a.example.com
  - b.example.com` },
      { title: 'templates/ingress.yaml', code: `
hosts:
{{- range .Values.hosts }}
  - host: {{ . }}
{{- end }}` },
    ],
    out: `
hosts:
  - host: a.example.com
  - host: b.example.com`,
    steps: [
      { out: 0, note: '<code>range</code> は、リストの要素の数だけ中身を繰り返す' },
      { hl: { 1: [0] }, out: 1, note: 'そのまま写る' },
      { hl: { 0: [1], 1: [1, 2] }, out: 2, fly: [{ text: 'a.example.com', from: [0, 1], to: 1 }], note: '<b>1 回目</b> <code>.</code> は <code>a.example.com</code>' },
      { hl: { 0: [2], 1: [1, 2] }, out: 3, fly: [{ text: 'b.example.com', from: [0, 2], to: 2 }], note: '<b>2 回目</b> <code>.</code> は <code>b.example.com</code>' },
      { hl: { 1: [3] }, out: 3, note: '要素がなくなったら、<code>end</code> の先へ進む' },
    ],
  },

  rangeMap: {
    panes: [
      { title: VALUES, code: `
replicas:
  dev: 1
  stg: 2` },
      { title: TPL, code: `
{{- range $env, $n := .Values.replicas }}
---
kind: Deployment
metadata:
  name: web-{{ $env }}
spec:
  replicas: {{ $n }}
{{- end }}` },
    ],
    out: `
---
kind: Deployment
metadata:
  name: web-dev
spec:
  replicas: 1
---
kind: Deployment
metadata:
  name: web-stg
spec:
  replicas: 2`,
    steps: [
      { out: 0, note: 'map を回すときは、キーと値を<em>変数</em>で受け取れる' },
      { hl: { 0: [1], 1: [0] }, out: 0, note: '<b>1 回目</b> <code>$env</code> は dev、<code>$n</code> は 1<small>変数を 1 つだけ書くと、キーではなく値が入る</small>' },
      { hl: { 0: [1], 1: [1, 2, 3, 4, 5, 6] }, out: 6, fly: [{ text: 'dev', from: [0, 1], to: 3 }, { text: '1', from: [0, 1], to: 5 }], note: '変数は、中のどこでも使える' },
      { hl: { 0: [2], 1: [0, 1, 2, 3, 4, 5, 6] }, out: 12, fly: [{ text: 'stg', from: [0, 2], to: 9 }, { text: '2', from: [0, 2], to: 11 }], note: '<b>2 回目</b> <code>$env</code> は stg、<code>$n</code> は 2<small>map はキーの名前順に回る</small>' },
      { hl: { 1: [7] }, out: 12, note: '<code>---</code> で区切ったので、Deployment が 2 つできる' },
    ],
  },

  dollar: {
    panes: [
      { title: VALUES, code: `
app: web
ports:
  - 80
  - 443` },
      { title: 'templates/service.yaml', code: `
ports:
{{- range .Values.ports }}
  - name: {{ $.Values.app }}-{{ . }}
    port: {{ . }}
{{- end }}` },
    ],
    out: `
ports:
  - name: web-80
    port: 80
  - name: web-443
    port: 443`,
    steps: [
      { panes: { 1: dollarWrong }, hl: { 0: [0], 1: [2] }, out: 0, note: '<code>range</code> の中から、外の <code>.Values.app</code> を読みたい' },
      { panes: { 1: dollarWrong }, hl: { 0: [2], 1: [2] }, out: 0, err: `
Error: ... at <.Values.app>:
can't evaluate field Values
in type interface {}`, note: '中では <code>.</code> が要素 (80) に変わっているので、<code>.Values</code> が見つからない' },
      { hl: { 0: [0], 1: [2] }, out: 1, note: '<code>$</code> は、いつでも<em>いちばん外の</em> <code>.</code> を指す' },
      { hl: { 0: [0, 2], 1: [2, 3] }, out: 3, fly: [{ text: 'web', from: [0, 0], to: 1 }, { text: '80', from: [0, 2], to: 1 }], note: '<b>1 回目</b> <code>$.Values.app</code> は web、<code>.</code> は 80' },
      { hl: { 0: [0, 3], 1: [2, 3] }, out: 5, fly: [{ text: 'web', from: [0, 0], to: 3 }, { text: '443', from: [0, 3], to: 3 }], note: '<b>2 回目</b> <code>.</code> は 443' },
    ],
  },

  nested: {
    panes: [
      { title: VALUES, code: `
envs: [dev, stg]` },
      { title: 'templates/ingress.yaml', code: `
{{- $variants := list "" "-auto" }}
{{- range $env := .Values.envs }}
{{- range $suffix := $variants }}
---
name: api-{{ $env }}{{ $suffix }}
{{- end }}
{{- end }}` },
    ],
    out: `
---
name: api-dev
---
name: api-dev-auto
---
name: api-stg
---
name: api-stg-auto`,
    steps: [
      { hl: { 1: [0] }, out: 0, note: '<code>:=</code> で変数を作る。<code>$variants</code> に、出したい種類のリストを入れる' },
      { hl: { 0: [0], 1: [1] }, out: 0, note: '<b>外の 1 回目</b> <code>$env</code> は dev' },
      { hl: { 1: [2, 3, 4, 5] }, out: 2, fly: [{ text: 'dev', from: [0, 0], to: 1 }], note: '<b>内の 1 回目</b> <code>$suffix</code> は空文字' },
      { hl: { 1: [2, 3, 4, 5] }, out: 4, fly: [{ text: '-auto', from: [1, 0], to: 3 }], note: '<b>内の 2 回目</b> <code>$suffix</code> は -auto' },
      { hl: { 0: [0], 1: [1, 2, 3, 4, 5, 6] }, out: 8, note: '<b>外の 2 回目</b> stg でも、内を 2 回まわす<small>2 × 2 で 4 つできる</small>' },
    ],
  },

  ws: {
    newline: true,
    panes: [
      { title: VALUES, code: `
debug: true` },
      { title: TPL, code: wsLeft },
    ],
    out: `
env:
  - name: LOG_LEVEL
  - name: APP`,
    steps: [
      { panes: { 1: wsLoose }, hl: { 1: [1, 3] }, out: `
env:

  - name: LOG_LEVEL

  - name: APP`, note: '<code>{{ if }}</code> の行は何も出さないが、行末の<em>改行は残る</em>。空行が 2 つできる' },
      { hl: { 1: [1, 3] }, out: 3, note: '<code>{{-</code> は、<em>左側</em>の空白と改行を消す' },
      { panes: { 1: wsBoth }, hl: { 1: [1] }, out: `
env:- name: LOG_LEVEL
  - name: APP`, err: `
Error: YAML parse error ...
mapping values are not allowed
in this context`, note: '<code>-}}</code> は<em>右側</em>を消す。次の行の字下げまで消えて、YAML が壊れる' },
    ],
  },

  glue: {
    newline: true,
    panes: [
      { title: VALUES, code: `
names: [a, b]` },
      { title: 'templates/configmap.yaml', code: `
{{- range .Values.names }}
---
name: {{ . }}
{{- end }}` },
    ],
    out: `
---
name: a
---
name: b`,
    steps: [
      { hl: { 1: [0, 1] }, out: 4, note: '<code>---</code> の前に改行があるので、リソースは 2 つに分かれる' },
      { panes: { 1: glueBad }, hl: { 1: [0, 1] }, out: `
---
name: a---
name: b`, note: '<code>-}}</code> を足すと、<code>---</code> が前の行に<em>くっつく</em>。2 つが 1 つにまとまる' },
    ],
  },

  include: {
    panes: [
      { title: VALUES, code: `
name: web` },
      { title: 'templates/_helpers.tpl', code: `
{{- define "app.labels" -}}
app: {{ .Values.name }}
team: sre
{{- end }}` },
      { title: TPL, code: `
metadata:
  labels:
    {{- include "app.labels" . | nindent 4 }}` },
    ],
    out: `
metadata:
  labels:
    app: web
    team: sre`,
    steps: [
      { hl: { 1: [0, 1, 2, 3] }, out: 0, note: '<code>define</code> で、かたまりに名前を付けておく' },
      { hl: { 2: [0, 1] }, out: 2, note: 'そのまま写る' },
      { hl: { 1: [0], 2: [2] }, out: 2, note: '<code>include</code> で呼び出す。後ろの <code>.</code> は、中で使う <code>.</code> を渡している' },
      { hl: { 0: [0], 1: [1, 2], 2: [2] }, out: `
metadata:
  labels:
app: web
team: sre`, fly: [{ text: 'web', from: [0, 0], to: 2 }], note: '中身が<em>文字列</em>になって返る。まだ字下げされていない' },
      { hl: { 2: [2] }, out: 4, note: '<code>nindent 4</code> が、先頭に改行を足して、各行を 4 文字下げる' },
    ],
  },

  indent: {
    panes: [
      { title: 'templates/_helpers.tpl', code: `
{{- define "app.labels" -}}
app: web
team: sre
{{- end }}` },
      { title: TPL, code: `
metadata:
  labels:
    {{- include "app.labels" . | indent 4 }}` },
    ],
    out: `
metadata:
  labels:
    app: web
    team: sre`,
    steps: [
      { hl: { 1: [2] }, out: `
metadata:
  labels:    app: web
    team: sre`, err: `
Error: YAML parse error ...
mapping values are not allowed
in this context`, note: '<code>indent 4</code> は各行を下げるだけ。<code>{{-</code> が前の改行を消すので、<code>labels:</code> の行に<em>つながる</em>' },
      { hl: { 1: [2] }, panes: { 1: `
metadata:
  labels:
{{ include "app.labels" . | indent 4 }}` }, out: 4, note: '<code>indent</code> で正しく出すには、タグを<em>行の先頭</em>に書く。まわりの YAML と深さがそろわない' },
      { hl: { 1: [2] }, panes: { 1: `
metadata:
  labels:
    {{- include "app.labels" . | nindent 4 }}` }, out: 4, note: '<code>nindent 4</code> は先に<em>改行を足す</em>。<code>{{-</code> と組にすると、<mark>タグをまわりの深さに合わせられる</mark>' },
    ],
  },

  toYaml: {
    panes: [
      { title: VALUES, code: `
resources:
  limits:
    cpu: 500m` },
      { title: TPL, code: `
resources:
  {{- toYaml .Values.resources | nindent 2 }}` },
    ],
    out: `
resources:
  limits:
    cpu: 500m`,
    steps: [
      { out: 0, note: '<code>toYaml</code> は、values の一部 (ここでは <code>resources</code> の下) を YAML の文字列にする' },
      { hl: { 1: [0] }, out: 1, note: 'そのまま写る' },
      { hl: { 0: [0, 1, 2], 1: [1] }, out: 3, note: '<code>nindent 2</code> で字下げをそろえる<small>values に項目を足しても、テンプレートは直さなくてよい</small>' },
    ],
  },
}

export const toLines = (s) => s.replace(/^\n/, '').replace(/\n$/, '').split('\n')
