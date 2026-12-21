import{B as e,R as t,_ as n,_t as r,b as i,bt as a,g as o,gt as s,p as c,w as l,y as u,yt as d}from"./modules/shiki-B4lhBmXg.js";import{U as f,V as p}from"./slidev/useNav-CWW2eC2k.js";import{t as m}from"./_plugin-vue_export-helper-BDNMzG2s.js";import"./slidev/client-BVq9gOnS.js";var h=`values.yaml`,g=`templates/deployment.yaml`,_=`
ports:
{{- range .Values.ports }}
  - name: {{ .Values.app }}-{{ . }}
    port: {{ . }}
{{- end }}`,v={values:{panes:[{title:h,code:`
name: web
replicas: 3`},{title:g,code:`
kind: Deployment
metadata:
  name: {{ .Values.name }}
spec:
  replicas: {{ .Values.replicas }}`}],out:`
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3`,steps:[{out:0,note:`<code>{{ }}</code> で囲んだところが<em>穴</em>。それ以外は、ただの文字`},{hl:{1:[0,1]},out:2,note:`穴のない行は、そのまま出力に写る`},{hl:{0:[0],1:[2]},out:3,fly:[{text:`web`,from:[0,0],to:2}],note:`<code>.Values.name</code> は、values.yaml の <code>name</code> を読む`},{hl:{0:[1],1:[3,4]},out:5,fly:[{text:`3`,from:[0,1],to:4}],note:`最後まで読むと、YAML が 1 つできあがる`}]},pipe:{panes:[{title:h,code:`
name: web
tag: ""`},{title:g,code:`
name: {{ .Values.name | upper | quote }}
tag: {{ .Values.tag | default "latest" }}`}],out:`
name: "WEB"
tag: latest`,steps:[{out:0,note:`<code>|</code> は、左の結果を右の関数に渡す<em>パイプ</em>`},{hl:{0:[0],1:[0]},out:0,note:`<code>.Values.name</code> を読む <span class="chain"><b>web</b></span>`},{hl:{0:[0],1:[0]},out:0,note:`<code>upper</code> が大文字にする <span class="chain">web → <b>WEB</b></span>`},{hl:{0:[0],1:[0]},out:1,fly:[{text:`web`,show:`"WEB"`,from:[0,0],to:0}],note:`<code>quote</code> が引用符で囲む <span class="chain">web → WEB → <b>"WEB"</b></span>`},{hl:{0:[1],1:[1]},out:2,fly:[{text:`latest`,from:[1,1],to:1}],note:`<code>default</code> は、値が空のときの代わりを決める`}]},if:{panes:[{title:h,code:`
debug: true`},{title:g,code:`
env:
  - name: APP
    value: web
{{- if .Values.debug }}
  - name: LOG_LEVEL
    value: debug
{{- end }}`}],out:`
env:
  - name: APP
    value: web
  - name: LOG_LEVEL
    value: debug`,steps:[{out:0,note:`<code>if</code> から <code>end</code> までは、条件が真のときだけ出る`},{hl:{1:[0,1,2]},out:3,note:`ここまでは、そのまま写る`},{hl:{0:[0],1:[3]},out:3,note:`<code>.Values.debug</code> は true なので、中に進む`},{hl:{1:[4,5]},out:5,note:`中身が出る`},{panes:{0:`
debug: false`},hl:{0:[0],1:[3,6]},out:`
env:
  - name: APP
    value: web`,note:`false にすると、<code>end</code> まで飛ばす<small>false、0、空文字、nil、空のリストや map が「偽」</small>`}]},dig:{panes:[{title:h,code:`
name: web`},{title:g,code:`
spec:
  port: {{ .Values.db.port }}`}],out:`
spec:
  port: 5432`,steps:[{hl:{0:[0]},out:0,note:`values.yaml に <code>db</code> が<em>無い</em>とき`},{hl:{1:[1]},out:0,err:`
Error: ... at <.Values.db.port>:
nil pointer evaluating
interface {}.port`,note:`途中のキーが無いと、<em>エラー</em>で止まる。出力は 1 行も出ない`},{hl:{1:[1]},panes:{1:`
spec:
  port: {{ .Values.db.port | default 5432 }}`},out:0,err:`
Error: ... at <.Values.db.port>:
nil pointer evaluating
interface {}.port`,note:`<code>default</code> を足しても同じ。<code>default</code> に届く前に止まる`},{hl:{1:[1]},panes:{1:`
spec:
  port: {{ dig "db" "port" 5432 .Values.AsMap }}`},out:2,note:`<code>dig</code> はキーを順にたどり、<mark>無ければ既定値を返す</mark>`},{hl:{1:[1]},panes:{1:`
spec:
  port: {{ dig "db" "port" 5432 .Values.AsMap }}`},out:2,note:`<span class="parts"><code>dig</code><span class="is-key"><code>"db" "port"</code><i>たどるキー</i></span><span class="is-default"><code>5432</code><i>無いときの値</i></span><span class="is-map"><code>.Values.AsMap</code><i>探す先の map</i></span></span><small><code>dig</code> が受け取れるのは map だけ。<code>.Values</code> は Helm の独自の型なので、<code>.AsMap</code> で map に直して渡す</small>`},{hl:{0:[2],1:[1]},panes:{0:`
name: web
db:
  port: 3306`,1:`
spec:
  port: {{ dig "db" "port" 5432 .Values.AsMap }}`},out:`
spec:
  port: 3306`,fly:[{text:`3306`,from:[0,2],to:1}],note:`キーがあれば、その値が出る`}]},with:{panes:[{title:h,code:`
resources:
  cpu: 500m
  memory: 256Mi`},{title:g,code:`
{{- with .Values.resources }}
limits:
  cpu: {{ .cpu }}
  memory: {{ .memory }}
{{- end }}`}],out:`
limits:
  cpu: 500m
  memory: 256Mi`,steps:[{out:0,note:`<code>with</code> は、<code>.</code> が指す先を変える`},{hl:{0:[0],1:[0]},out:0,note:`ここから <code>.</code> は <code>.Values.resources</code> を指す`},{hl:{0:[1,2],1:[1,2,3]},out:3,fly:[{text:`500m`,from:[0,1],to:1},{text:`256Mi`,from:[0,2],to:2}],note:`中では <code>.cpu</code> と短く書ける`},{hl:{1:[4]},out:3,note:`<code>end</code> で <code>.</code> は元に戻る<small>値が空なら、中身は出ない</small>`}]},rangeList:{panes:[{title:h,code:`
hosts:
  - a.example.com
  - b.example.com`},{title:`templates/ingress.yaml`,code:`
hosts:
{{- range .Values.hosts }}
  - host: {{ . }}
{{- end }}`}],out:`
hosts:
  - host: a.example.com
  - host: b.example.com`,steps:[{out:0,note:`<code>range</code> は、リストの要素の数だけ中身を繰り返す`},{hl:{1:[0]},out:1,note:`そのまま写る`},{hl:{0:[1],1:[1,2]},out:2,fly:[{text:`a.example.com`,from:[0,1],to:1}],note:`<b>1 回目</b> <code>.</code> は <code>a.example.com</code>`},{hl:{0:[2],1:[1,2]},out:3,fly:[{text:`b.example.com`,from:[0,2],to:2}],note:`<b>2 回目</b> <code>.</code> は <code>b.example.com</code>`},{hl:{1:[3]},out:3,note:`要素がなくなったら、<code>end</code> の先へ進む`}]},rangeMap:{panes:[{title:h,code:`
replicas:
  dev: 1
  stg: 2`},{title:g,code:`
{{- range $env, $n := .Values.replicas }}
---
kind: Deployment
metadata:
  name: web-{{ $env }}
spec:
  replicas: {{ $n }}
{{- end }}`}],out:`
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
  replicas: 2`,steps:[{out:0,note:`map を回すときは、キーと値を<em>変数</em>で受け取れる`},{hl:{0:[1],1:[0]},out:0,note:`<b>1 回目</b> <code>$env</code> は dev、<code>$n</code> は 1<small>変数を 1 つだけ書くと、キーではなく値が入る</small>`},{hl:{0:[1],1:[1,2,3,4,5,6]},out:6,fly:[{text:`dev`,from:[0,1],to:3},{text:`1`,from:[0,1],to:5}],note:`変数は、中のどこでも使える`},{hl:{0:[2],1:[0,1,2,3,4,5,6]},out:12,fly:[{text:`stg`,from:[0,2],to:9},{text:`2`,from:[0,2],to:11}],note:`<b>2 回目</b> <code>$env</code> は stg、<code>$n</code> は 2<small>map はキーの名前順に回る</small>`},{hl:{1:[7]},out:12,note:`<code>---</code> で区切ったので、Deployment が 2 つできる`}]},dollar:{panes:[{title:h,code:`
app: web
ports:
  - 80
  - 443`},{title:`templates/service.yaml`,code:`
ports:
{{- range .Values.ports }}
  - name: {{ $.Values.app }}-{{ . }}
    port: {{ . }}
{{- end }}`}],out:`
ports:
  - name: web-80
    port: 80
  - name: web-443
    port: 443`,steps:[{panes:{1:_},hl:{0:[0],1:[2]},out:0,note:`<code>range</code> の中から、外の <code>.Values.app</code> を読みたい`},{panes:{1:_},hl:{0:[2],1:[2]},out:0,err:`
Error: ... at <.Values.app>:
can't evaluate field Values
in type interface {}`,note:`中では <code>.</code> が要素 (80) に変わっているので、<code>.Values</code> が見つからない`},{hl:{0:[0],1:[2]},out:1,note:`<code>$</code> は、いつでも<em>いちばん外の</em> <code>.</code> を指す`},{hl:{0:[0,2],1:[2,3]},out:3,fly:[{text:`web`,from:[0,0],to:1},{text:`80`,from:[0,2],to:1}],note:`<b>1 回目</b> <code>$.Values.app</code> は web、<code>.</code> は 80`},{hl:{0:[0,3],1:[2,3]},out:5,fly:[{text:`web`,from:[0,0],to:3},{text:`443`,from:[0,3],to:3}],note:`<b>2 回目</b> <code>.</code> は 443`}]},nested:{panes:[{title:h,code:`
envs: [dev, stg]`},{title:`templates/ingress.yaml`,code:`
{{- $variants := list "" "-auto" }}
{{- range $env := .Values.envs }}
{{- range $suffix := $variants }}
---
name: api-{{ $env }}{{ $suffix }}
{{- end }}
{{- end }}`}],out:`
---
name: api-dev
---
name: api-dev-auto
---
name: api-stg
---
name: api-stg-auto`,steps:[{hl:{1:[0]},out:0,note:`<code>:=</code> で変数を作る。<code>$variants</code> に、出したい種類のリストを入れる`},{hl:{0:[0],1:[1]},out:0,note:`<b>外の 1 回目</b> <code>$env</code> は dev`},{hl:{1:[2,3,4,5]},out:2,fly:[{text:`dev`,from:[0,0],to:1}],note:`<b>内の 1 回目</b> <code>$suffix</code> は空文字`},{hl:{1:[2,3,4,5]},out:4,fly:[{text:`-auto`,from:[1,0],to:3}],note:`<b>内の 2 回目</b> <code>$suffix</code> は -auto`},{hl:{0:[0],1:[1,2,3,4,5,6]},out:8,note:`<b>外の 2 回目</b> stg でも、内を 2 回まわす<small>2 × 2 で 4 つできる</small>`}]},ws:{newline:!0,panes:[{title:h,code:`
debug: true`},{title:g,code:`
env:
{{- if .Values.debug }}
  - name: LOG_LEVEL
{{- end }}
  - name: APP`}],out:`
env:
  - name: LOG_LEVEL
  - name: APP`,steps:[{panes:{1:`
env:
{{ if .Values.debug }}
  - name: LOG_LEVEL
{{ end }}
  - name: APP`},hl:{1:[1,3]},out:`
env:

  - name: LOG_LEVEL

  - name: APP`,note:`<code>{{ if }}</code> の行は何も出さないが、行末の<em>改行は残る</em>。空行が 2 つできる`},{hl:{1:[1,3]},out:3,note:`<code>{{-</code> は、<em>左側</em>の空白と改行を消す`},{panes:{1:`
env:
{{- if .Values.debug -}}
  - name: LOG_LEVEL
{{- end }}
  - name: APP`},hl:{1:[1]},out:`
env:- name: LOG_LEVEL
  - name: APP`,err:`
Error: YAML parse error ...
mapping values are not allowed
in this context`,note:`<code>-}}</code> は<em>右側</em>を消す。次の行の字下げまで消えて、YAML が壊れる`}]},glue:{newline:!0,panes:[{title:h,code:`
names: [a, b]`},{title:`templates/configmap.yaml`,code:`
{{- range .Values.names }}
---
name: {{ . }}
{{- end }}`}],out:`
---
name: a
---
name: b`,steps:[{hl:{1:[0,1]},out:4,note:`<code>---</code> の前に改行があるので、リソースは 2 つに分かれる`},{panes:{1:`
{{- range .Values.names -}}
---
name: {{ . }}
{{- end }}`},hl:{1:[0,1]},out:`
---
name: a---
name: b`,note:`<code>-}}</code> を足すと、<code>---</code> が前の行に<em>くっつく</em>。2 つが 1 つにまとまる`}]},include:{panes:[{title:h,code:`
name: web`},{title:`templates/_helpers.tpl`,code:`
{{- define "app.labels" -}}
app: {{ .Values.name }}
team: sre
{{- end }}`},{title:g,code:`
metadata:
  labels:
    {{- include "app.labels" . | nindent 4 }}`}],out:`
metadata:
  labels:
    app: web
    team: sre`,steps:[{hl:{1:[0,1,2,3]},out:0,note:`<code>define</code> で、かたまりに名前を付けておく`},{hl:{2:[0,1]},out:2,note:`そのまま写る`},{hl:{1:[0],2:[2]},out:2,note:`<code>include</code> で呼び出す。後ろの <code>.</code> は、中で使う <code>.</code> を渡している`},{hl:{0:[0],1:[1,2],2:[2]},out:`
metadata:
  labels:
app: web
team: sre`,fly:[{text:`web`,from:[0,0],to:2}],note:`中身が<em>文字列</em>になって返る。まだ字下げされていない`},{hl:{2:[2]},out:4,note:`<code>nindent 4</code> が、先頭に改行を足して、各行を 4 文字下げる`}]},indent:{panes:[{title:`templates/_helpers.tpl`,code:`
{{- define "app.labels" -}}
app: web
team: sre
{{- end }}`},{title:g,code:`
metadata:
  labels:
    {{- include "app.labels" . | indent 4 }}`}],out:`
metadata:
  labels:
    app: web
    team: sre`,steps:[{hl:{1:[2]},out:`
metadata:
  labels:    app: web
    team: sre`,err:`
Error: YAML parse error ...
mapping values are not allowed
in this context`,note:`<code>indent 4</code> は各行を下げるだけ。<code>{{-</code> が前の改行を消すので、<code>labels:</code> の行に<em>つながる</em>`},{hl:{1:[2]},panes:{1:`
metadata:
  labels:
{{ include "app.labels" . | indent 4 }}`},out:4,note:`<code>indent</code> で正しく出すには、タグを<em>行の先頭</em>に書く。まわりの YAML と深さがそろわない`},{hl:{1:[2]},panes:{1:`
metadata:
  labels:
    {{- include "app.labels" . | nindent 4 }}`},out:4,note:`<code>nindent 4</code> は先に<em>改行を足す</em>。<code>{{-</code> と組にすると、<mark>タグをまわりの深さに合わせられる</mark>`}]},toYaml:{panes:[{title:h,code:`
resources:
  limits:
    cpu: 500m`},{title:g,code:`
resources:
  {{- toYaml .Values.resources | nindent 2 }}`}],out:`
resources:
  limits:
    cpu: 500m`,steps:[{out:0,note:`<code>toYaml</code> は、values の一部 (ここでは <code>resources</code> の下) を YAML の文字列にする`},{hl:{1:[0]},out:1,note:`そのまま写る`},{hl:{0:[0,1,2],1:[1]},out:3,note:`<code>nindent 2</code> で字下げをそろえる<small>values に項目を足しても、テンプレートは直さなくてよい</small>`}]}},y=e=>e.replace(/^\n/,``).replace(/\n$/,``).split(`
`),b=[`viewBox`,`aria-label`],x=[`y`,`height`],S=[`y`],C=[`y`],ee=[`y`],te=[`x`,`y`,`textLength`],ne=[`d`],w=[`d`],T=[`height`],E=[`x`],D=[`x`,`y`,`textLength`],O=[`x`,`y`],k=[`x`,`y`,`textLength`],A=[`x`,`y`,`width`,`height`],j=[`x`,`y`,`textLength`],M=[`innerHTML`],N=9.6,P=24,F=26,I=14,L=8,R=10,z=478,B=512,V=348,H=m(l({__name:`TplRun`,props:{name:{},at:{default:0}},setup(l){let{$slidev:m,$nav:h,$clicksContext:g,$clicks:_,$page:H,$renderContext:re,$frontmatter:ie}=f(),U=v[l.name],W=e=>U.steps[Math.max(0,Math.min(e,U.steps.length-1))],G=o(()=>W(l.at)),K=e=>U.panes.map((t,n)=>y(e.panes?.[n]??t.code)),q=e=>typeof e.out==`number`?y(U.out).slice(0,e.out):e.out?y(e.out):[],J=o(()=>{let e=0;return U.panes.map((t,n)=>{let r=Math.max(...U.steps.map(e=>y(e.panes?.[n]??t.code).length)),i={title:t.title,y:e,h:42+r*P,lines:K(G.value)[n]};return e+=i.h+R,i})}),Y=Math.max(...U.steps.map(e=>q(e).length+(e.err?y(e.err).length+1:0))),X=o(()=>{let e=J.value[J.value.length-1];return Math.max(e.y+e.h,42+Y*P)}),Z=(e,t)=>e+F+L+t*P,Q=e=>{let t=e.length-e.trimStart().length,n=e.trimStart();return{indent:t,len:n.length,segs:n.split(/(\{\{.*?\}\})/).filter(Boolean).map(e=>({t:e,act:e.startsWith(`{{`)}))}},$=o(()=>{let e=l.at>0?q(W(l.at-1)):q(G.value),t=e=>e.length-e.trimStart().length;return q(G.value).map((n,r)=>{let i=e[r]!==void 0&&e[r]!==n&&e[r].trim()===n.trim();return{line:n,isNew:e[r]!==n&&!i,shift:i?(t(e[r])-t(n))*N:0}})}),ae=o(()=>G.value.err?y(G.value.err):[]),oe=o(()=>!!G.value.fly?.length),se=o(()=>(G.value.fly??[]).map(e=>{let[t,n]=e.from,r=J.value[t],i=e.show??e.text,a=I+Math.max(0,r.lines[n].lastIndexOf(e.text))*N,o=Z(r.y,n),s=526+Math.max(0,q(G.value)[e.to].indexOf(i))*N,c=Z(0,e.to);return{show:i,x:s,y:c,w:i.length*N,from:`${a-s}px, ${o-c}px`}})),ce=p();return(o,f)=>(t(),i(`div`,{class:r([`tpl-run`,{"is-active":s(ce)}])},[(t(),i(`svg`,{viewBox:`0 -2 860 ${X.value+4}`,role:`img`,"aria-label":`${s(U).panes.map(e=>e.title).join(` と `)} から、helm template の出力ができるまで`},[(t(!0),i(c,null,e(J.value,(o,s)=>(t(),i(`g`,{key:s},[n(`rect`,{class:`pane`,x:`0`,y:o.y,width:z,height:o.h,rx:`8`},null,8,x),n(`text`,{class:`pane-title`,x:I,y:o.y+18},a(o.title),9,S),(t(!0),i(c,null,e(G.value.hl?.[s]??[],e=>(t(),i(`g`,{key:`${l.at}-${e}`,class:`hl`},[n(`rect`,{x:`0`,y:Z(o.y,e),width:z,height:P},null,8,C),n(`rect`,{class:`hl-bar`,x:`0`,y:Z(o.y,e),width:`5`,height:P},null,8,ee)]))),128)),(t(!0),i(c,null,e(o.lines,(n,s)=>(t(),i(c,{key:s},[n.trim()?(t(),i(`text`,{key:0,class:`code`,x:I+Q(n).indent*N,y:Z(o.y,s)+17,textLength:Q(n).len*N,lengthAdjust:`spacing`},[(t(!0),i(c,null,e(Q(n).segs,(e,n)=>(t(),i(`tspan`,{key:n,class:r({act:e.act})},a(e.t),3))),128))],8,te)):u(`v-if`,!0)],64))),128))]))),128)),u(` 矢じりは marker にしない。同じ id の marker が隠れたスライドにもあると、描かれない `),n(`path`,{class:`flow`,d:`M484,${X.value/2} H${B-16}`},null,8,ne),n(`path`,{class:`flow-head`,d:`M${B-20},${X.value/2-8} L${B-5},${X.value/2} L${B-20},${X.value/2+8} z`},null,8,w),n(`rect`,{class:`pane is-out`,x:B,y:`0`,width:V,height:X.value,rx:`8`},null,8,T),n(`text`,{class:`pane-title`,x:526,y:`18`},`出力 (helm template)`,8,E),(t(),i(`g`,{key:l.at},[(t(!0),i(c,null,e($.value,(e,n)=>(t(),i(c,{key:n},[e.line.trim()?(t(),i(`text`,{key:0,class:r([`code`,{"is-new":e.isNew,"is-late":oe.value,"is-shift":e.shift}]),style:d({"--shift":`${e.shift}px`}),x:526+Q(e.line).indent*N,y:Z(0,n)+17,textLength:Q(e.line).len*N,lengthAdjust:`spacing`},a(e.line.trimStart()),15,D)):u(`v-if`,!0),s(U).newline?(t(),i(`text`,{key:1,class:r([`code nl`,{"is-new":e.isNew}]),x:526+e.line.length*N+4,y:Z(0,n)+17},`↵`,10,O)):u(`v-if`,!0)],64))),128)),(t(!0),i(c,null,e(ae.value,(e,n)=>(t(),i(`text`,{key:`e${n}`,class:`code err is-new`,x:526,y:Z(0,($.value.length?$.value.length+1:0)+n)+17,textLength:e.length*N,lengthAdjust:`spacing`},a(e),9,k))),128)),(t(!0),i(c,null,e(se.value,(e,r)=>(t(),i(`g`,{key:r,class:`fly`,style:d({"--from":e.from})},[n(`rect`,{x:e.x-4,y:e.y+1,width:e.w+8,height:P-2,rx:`5`},null,8,A),n(`text`,{class:`code`,x:e.x,y:e.y+17,textLength:e.w,lengthAdjust:`spacing`},a(e.show),9,j)],4))),128))]))],8,b)),(t(),i(`p`,{key:l.at,class:`tpl-note`,innerHTML:G.value.note},null,8,M))],2))}}),[[`__scopeId`,`data-v-a7e1acc0`]]);export{H as t};