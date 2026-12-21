import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { escapeHtml, renderIdeas, renderIndex, renderStudy } from "./index-page.mjs";

// ── 1. デッキの列挙 ─────────────────────────────
// withFileTypes を付けると名前だけでなく「ディレクトリか?」も分かる
const decks = readdirSync("slides", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()
  .reverse(); // ディレクトリ名が日付始まりなので、逆順 = 新しい順

// ── 2. 各デッキのメタデータ収集 ─────────────────
function parseFrontmatter(mdPath) {
  const md = readFileSync(mdPath, "utf8");
  const match = md.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.+)$/);
    if (kv) fm[kv[1]] = kv[2].trim();
  }
  return fm;
}

const includeDrafts = process.env.INCLUDE_DRAFTS === "1";

// 一覧のソートキー。frontmatter の date: (YYYY-MM-DD) が無ければディレクトリ名の
// 日付を使い、月までしか無ければ 1 日扱いにする
function deckDate(dir, fm) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(fm.date ?? "")) return fm.date;
  const m = dir.match(/^(\d{4}-\d{2})(-\d{2})?/);
  if (!m) return "";
  return m[1] + (m[2] ?? "-01");
}

const allEntries = decks.map((dir) => {
  const fm = parseFrontmatter(`slides/${dir}/slides.md`);
  // frontmatter の slug: があれば優先、なければディレクトリ名から日付を剥がす
  const slug = fm.slug ?? dir.replace(/^\d{4}-\d{2}(-\d{2})?-/, "");
  return {
    kind: "deck",
    dir,
    slug,
    date: deckDate(dir, fm),
    title: fm.title ?? dir,
    event: fm.event ?? "",
    docswell: fm.docswell ?? "",
    draft: fm.draft === "true",
    // unlisted: 配信はするが一覧に載せない (URL を知っている人にだけ見せる)。
    // draft がビルドごと止めるのに対し、こちらは dist/<slug>/ を作る
    unlisted: fm.unlisted === "true",
    // prebuilt: CI から読めないテーマ (会社のリポジトリなど) を link: で参照するデッキ。
    // 手元のビルド結果を prebuilt/<slug>/ にコミットし、テーマが無い CI ではそれを配信する
    prebuilt: fm.prebuilt === "true",
    // study: 自分の勉強用のデッキ。配信するが、登壇の一覧ではなく /study/ に載せる
    study: fm.study === "true",
    // idea: まだ作っていないデッキの案。ビルドせず、題と memo: を /ideas/ に載せる
    idea: fm.idea === "true",
    memo: fm.memo ?? "",
  };
});

const visible = allEntries.filter((e) => includeDrafts || !e.draft);
const ideas = visible.filter((e) => e.idea);
const entries = visible.filter((e) => !e.idea);
for (const e of allEntries.filter((e) => e.draft)) {
  console.log(
    includeDrafts
      ? `draft: ${e.dir} (INCLUDE_DRAFTS=1 のためビルドに含める)`
      : `draft: ${e.dir} をスキップ`,
  );
}
// 一覧に載せるデッキ。ビルド対象 (entries) とは別に持つ
const listed = entries.filter((e) => !e.unlisted && !e.study);
const studies = entries.filter((e) => e.study && !e.unlisted);
for (const e of entries.filter((e) => e.unlisted)) {
  console.log(`unlisted: ${e.dir} -> /${e.slug}/ (ビルドするが一覧に載せない)`);
}
for (const e of studies) console.log(`study: ${e.dir} -> /${e.slug}/ (/study/ に載せる)`);
for (const e of ideas) console.log(`idea: ${e.dir} (ビルドせず /ideas/ に載せる)`);

// ── 3. slug の検証と重複検出 ────────────────────
// slug は URL とキャッシュのパスに使うので、英数字とハイフン以外は通さない
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const seen = new Map();
for (const e of allEntries) {
  if (!SLUG_RE.test(e.slug)) {
    console.error(`slug "${e.slug}" (${e.dir}) が ${SLUG_RE} を満たしません`);
    process.exit(1);
  }
  if (seen.has(e.slug)) {
    console.error(
      `slug "${e.slug}" が重複: ${seen.get(e.slug)} と ${e.dir}\n` +
      `どちらかの slides.md の frontmatter に slug: を指定して回避してください`,
    );
    process.exit(1);
  }
  seen.set(e.slug, e.dir);
}

// ── 4. OGP 用のメタタグ注入 ─────────────────────
// og:image / og:url は絶対 URL でないと SNS のクローラが解決しないが、Slidev の seoMeta は
// --base を付けてくれない。配信元 URL を知っているのはここだけなので、ビルド後の
// index.html に不足分を足す。デッキが seoMeta で明示したタグは上書きしない
const SITE_URL = (() => {
  const pattern = readFileSync("wrangler.jsonc", "utf8").match(/"pattern":\s*"([^"]+)"/)?.[1];
  if (!pattern) {
    console.error("wrangler.jsonc の routes[].pattern から配信元ドメインを取れません");
    process.exit(1);
  }
  return `https://${pattern}`;
})();
// 一覧ページの共通スタイルと背景の配信元。ローカル確認では BRAND_BASE で差し替える
const BRAND = process.env.BRAND_BASE ?? "https://mozumasu.com";
// INDEX_ONLY=1: デッキをビルドせず dist/index.html だけ生成する (一覧のローカル確認用)。
// カバー画像は手元に無いので本番から読む
const indexOnly = process.env.INDEX_ONLY === "1";

const metaAttr = (t) => (t.property ? `property="${t.property}"` : `name="${t.name}"`);

// tags: [{ property | name, content }]。同名タグがあれば残し、無いものだけ </head> の前に足す。
// replace に挙げたタグは中身を差し替える (Slidev が info の生値を入れる description 用)
function injectMeta(htmlPath, tags, replace = []) {
  let html = readFileSync(htmlPath, "utf8");
  for (const t of replace) {
    html = html.replace(new RegExp(`<meta ${metaAttr(t)} content="[^"]*">`), `<meta ${metaAttr(t)} content="${escapeHtml(t.content)}">`);
  }
  const metas = tags
    .filter((t) => !html.includes(metaAttr(t)))
    .map((t) => `<meta ${metaAttr(t)} content="${escapeHtml(t.content)}">`)
    .join("\n");
  writeFileSync(htmlPath, html.replace("</head>", `${metas}\n</head>`));
}

// ── 5. docswell の RSS 取得 ─────────────────────
// 依存を増やさず正規表現で抜く。RSS の値はそのまま HTML に出すので信用しない
const DOCSWELL_FEED = "https://www.docswell.com/user/mozumasu/feed";
const MONTHS = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };

// pubDate は RFC 822 で年が 2 桁 ("Thu, 02 Apr 26 11:30:00 +0900")。Date.parse に
// 任せると世紀の解釈が処理系依存なので自前で YYYY-MM-DD に直す
function parsePubDate(s) {
  const m = s.match(/^\w{3}, (\d{1,2}) (\w{3}) (\d{2}|\d{4}) /);
  if (!m || !MONTHS[m[2]]) return null;
  const year = m[3].length === 2 ? `20${m[3]}` : m[3];
  return `${year}-${MONTHS[m[2]]}-${m[1].padStart(2, "0")}`;
}

// 突合用。RSS の link には ?ref=rss が付くので query を落として比べる
const canonical = (url) => url.replace(/[?#].*$/, "").replace(/\/$/, "");

async function fetchDocswell() {
  let xml;
  try {
    const res = await fetch(DOCSWELL_FEED);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    xml = await res.text();
  } catch (err) {
    console.error(`docswell の RSS 取得に失敗: ${DOCSWELL_FEED}\n${err}`);
    process.exit(1);
  }
  const items = [];
  for (const [, body] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = body.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/)?.[1].trim();
    const link = body.match(/<link>\s*([^<\s]+)\s*<\/link>/)?.[1];
    const date = parsePubDate(body.match(/<pubDate>\s*([^<]+?)\s*<\/pubDate>/)?.[1] ?? "");
    const image = body.match(/<media:thumbnail\b[^>]*\burl="([^"]+)"/)?.[1];
    if (!title || !link || !date || !image || !link.startsWith("https://") || !image.startsWith("https://")) {
      console.error(`docswell の RSS item を解釈できない (構造が変わった?):\n${body}`);
      process.exit(1);
    }
    items.push({
      kind: "docswell",
      // docswell 側が付ける "[スライド] " の接頭辞は一覧では不要
      title: title.replace(/^\[スライド\]\s*/, ""),
      link,
      date,
      image,
    });
  }
  if (items.length === 0) {
    console.error(`docswell の RSS に item が無い (構造が変わった?): ${DOCSWELL_FEED}`);
    process.exit(1);
  }
  return items;
}

const docswellItems = await fetchDocswell();
console.log(`docswell: ${docswellItems.length} 件`);

// ── 5b. 他サイトで公開しているデッキ ────────────
// このリポジトリでビルドしないデッキ (会社のリポジトリの GitHub Pages など) を
// external/talks.json に手で書く。サムネイルは external/ に置き、dist/external/ に配る
const EXTERNAL_DIR = "external";
const externalItems = JSON.parse(readFileSync(`${EXTERNAL_DIR}/talks.json`, "utf8")).map((x) => {
  const ok =
    x.title && /^\d{4}-\d{2}-\d{2}$/.test(x.date ?? "") && x.link?.startsWith("https://") &&
    /^[a-z0-9][a-z0-9.-]*\.(png|jpg|webp)$/.test(x.image ?? "") && existsSync(`${EXTERNAL_DIR}/${x.image}`);
  if (!ok) {
    console.error(`${EXTERNAL_DIR}/talks.json のエントリが不正 (title / date / https の link / ${EXTERNAL_DIR}/ にある image が必要):\n${JSON.stringify(x)}`);
    process.exit(1);
  }
  return { kind: "external", title: x.title, date: x.date, event: x.event ?? "", link: x.link, image: x.image };
});
// 一覧ページとサムネイル置き場のパス。同じ slug のデッキがあると上書きし合う
const STUDY_DIR = "study";
const IDEAS_DIR = "ideas";
for (const reserved of [EXTERNAL_DIR, STUDY_DIR, IDEAS_DIR]) {
  if (allEntries.some((e) => e.slug === reserved)) {
    console.error(`slug "${reserved}" は一覧ページやサムネイル置き場のパスと衝突するので使えません`);
    process.exit(1);
  }
}
console.log(`external: ${externalItems.length} 件`);

// ── 6. デッキごとのビルドキャッシュ ─────────────
// 入力 (デッキのファイル、link: 参照しているテーマ、lockfile、このスクリプト) の
// ハッシュが一致するビルド成果物が .cache/decks/<slug>/<hash>/ にあれば再利用する。
// CI では .cache/decks を actions/cache で持ち越す。DECK_CACHE=0 で無効化できる
const CACHE_DIR = ".cache/decks";
const useCache = process.env.DECK_CACHE !== "0";

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const p = `${dir}/${entry.name}`;
    if (entry.isDirectory()) yield* walk(p);
    else if (entry.isFile()) yield p;
  }
}

// デッキの package.json が link: で参照しているディレクトリ (絶対パス)
function linkedDirs(e) {
  const pkg = JSON.parse(readFileSync(`slides/${e.dir}/package.json`, "utf8"));
  return Object.values({ ...pkg.dependencies, ...pkg.devDependencies })
    .filter((spec) => typeof spec === "string" && spec.startsWith("link:"))
    .map((spec) => resolve(`slides/${e.dir}`, spec.slice("link:".length)));
}

function hashTree(h, dir) {
  for (const p of walk(dir)) {
    h.update(p);
    h.update(readFileSync(p));
  }
}

function hashInputs(e) {
  const h = createHash("sha256");
  const addFile = (p) => {
    h.update(p);
    h.update(readFileSync(p));
  };
  hashTree(h, `slides/${e.dir}`);
  // link: 参照のテーマ・アドオンは lockfile に内容が載らないので、実体と
  // リンク先リポジトリの lockfile (テーマ側の依存) を辿ってハッシュする
  for (const linked of linkedDirs(e)) {
    hashTree(h, linked);
    for (let dir = linked; dir !== dirname(dir); dir = dirname(dir)) {
      if (existsSync(`${dir}/pnpm-lock.yaml`)) {
        addFile(`${dir}/pnpm-lock.yaml`);
        break;
      }
    }
  }
  addFile("pnpm-lock.yaml");
  addFile("wrangler.jsonc"); // SITE_URL の元。og:url に入る
  addFile("scripts/build.mjs");
  return h.digest("hex").slice(0, 32);
}

// 削除・改名されたデッキのキャッシュは誰も消さないので、現存する slug 以外を掃除する
if (useCache && existsSync(CACHE_DIR)) {
  const live = new Set(allEntries.map((e) => e.slug));
  for (const slug of readdirSync(CACHE_DIR)) {
    if (!live.has(slug)) rmSync(`${CACHE_DIR}/${slug}`, { recursive: true, force: true });
  }
}

// ── 7. コミット済みのビルド成果物 (prebuilt) ────
// prebuilt: true のデッキは、テーマが手元にあればビルドして prebuilt/<slug>/ を更新し、
// 無ければ (CI) prebuilt/<slug>/ をそのまま配信する。.source-hash にはデッキのソース
// (slides/<dir>/) のハッシュを残し、ソースを直したのに prebuilt を更新し忘れたら CI で止める。
// テーマ側の変更は CI から見えないので検出できない
const PREBUILT_DIR = "prebuilt";
const SOURCE_HASH = ".source-hash";

// 手元と CI で同じ値になるよう、.gitignore で無視されるファイル (.DS_Store など) は入れない
function sourceHash(e) {
  const h = createHash("sha256");
  const files = execSync(`git ls-files -z --cached --others --exclude-standard -- slides/${e.dir}`, { encoding: "utf8" })
    .split("\0")
    .filter((p) => p && existsSync(p))
    .sort();
  for (const p of files) {
    h.update(p);
    h.update(readFileSync(p));
  }
  return h.digest("hex").slice(0, 32);
}

function savePrebuilt(e) {
  const dest = `${PREBUILT_DIR}/${e.slug}`;
  rmSync(dest, { recursive: true, force: true });
  cpSync(`dist/${e.slug}`, dest, { recursive: true });
  writeFileSync(`${dest}/${SOURCE_HASH}`, `${sourceHash(e)}\n`);
  console.log(`prebuilt: ${dest}/ を更新 (コミットしてください)`);
}

function usePrebuilt(e, missing) {
  const src = `${PREBUILT_DIR}/${e.slug}`;
  if (!existsSync(`${src}/index.html`) || !existsSync(`${src}/cover.png`) || !existsSync(`${src}/${SOURCE_HASH}`)) {
    console.error(`${src}/ がありません。テーマのある手元で pnpm build し、${src}/ をコミットしてください`);
    process.exit(1);
  }
  if (readFileSync(`${src}/${SOURCE_HASH}`, "utf8").trim() !== sourceHash(e)) {
    console.error(`slides/${e.dir}/ が ${src}/ のビルド後に変わっています。手元で pnpm build し、${src}/ をコミットしてください`);
    process.exit(1);
  }
  console.log(`\n=== prebuilt: ${e.dir} -> /${e.slug}/ (テーマが無い: ${missing.join(", ")}) ===`);
  cpSync(src, `dist/${e.slug}`, { recursive: true, filter: (p) => !p.endsWith(`/${SOURCE_HASH}`) });
}

// 削除・改名されたデッキや prebuilt をやめたデッキの成果物を掃除する
if (existsSync(PREBUILT_DIR)) {
  const live = new Set(allEntries.filter((e) => e.prebuilt).map((e) => e.slug));
  for (const slug of readdirSync(PREBUILT_DIR)) {
    if (!live.has(slug)) rmSync(`${PREBUILT_DIR}/${slug}`, { recursive: true, force: true });
  }
}

// ── 8. 各デッキをビルドして dist/<slug> に集約 ──
if (!indexOnly) rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
for (const e of indexOnly ? [] : entries) {
  const missing = linkedDirs(e).filter((dir) => !existsSync(dir));
  if (missing.length > 0) {
    if (!e.prebuilt) {
      console.error(`${e.dir} の link: 先がありません: ${missing.join(", ")}`);
      process.exit(1);
    }
    usePrebuilt(e, missing);
    continue;
  }
  // 下書きを含めたビルド (INCLUDE_DRAFTS=1) の成果物はコミットさせない
  const save = e.prebuilt && !e.draft;

  const hash = useCache ? hashInputs(e) : null;
  const cached = hash && `${CACHE_DIR}/${e.slug}/${hash}`;
  // 中身の欠けたエントリを掴まないよう、必須ファイルの存在まで見てからヒット扱いにする
  if (cached && existsSync(`${cached}/index.html`) && existsSync(`${cached}/cover.png`)) {
    console.log(`\n=== cache hit: ${e.dir} -> /${e.slug}/ (${hash}) ===`);
    cpSync(cached, `dist/${e.slug}`, { recursive: true });
    if (save) savePrebuilt(e);
    continue;
  }

  console.log(`\n=== build: ${e.dir} -> /${e.slug}/ ===`);
  execSync(
    `pnpm --filter ./slides/${e.dir} exec slidev build slides.md --base /${e.slug}/ --out ../../dist/${e.slug}`,
    { stdio: "inherit" },
  );
  rmSync(`dist/${e.slug}/_redirects`, { force: true }); // Netlify 用の _redirects は不要なので削除

  // 一覧のサムネイルと og:image を兼ねて 1 ページ目を PNG に書き出す (dist/<slug>/cover.png)。
  // scale 1.2 で 1200x675 になり、OGP が推奨する 1200 幅に揃う
  const exportDir = `dist/${e.slug}/.cover-export`;
  execSync(
    `pnpm --filter ./slides/${e.dir} exec slidev export slides.md --format png --range 1 --scale 1.2 --output ../../${exportDir}`,
    { stdio: "inherit" },
  );
  // 出力名は Slidev のバージョンで 1.png / 01.png が揺れる
  const exported = readdirSync(exportDir).find((f) => f.endsWith(".png"));
  renameSync(`${exportDir}/${exported}`, `dist/${e.slug}/cover.png`);
  rmSync(exportDir, { recursive: true, force: true });

  const deckUrl = `${SITE_URL}/${e.slug}/`;
  const description = e.study ? "勉強用のスライド" : e.event ? `${e.event} の登壇資料` : "登壇資料";
  injectMeta(
    `dist/${e.slug}/index.html`,
    [
      { property: "og:type", content: "article" },
      { property: "og:url", content: deckUrl },
      { property: "og:image", content: `${deckUrl}cover.png` },
      { property: "og:site_name", content: "Talks by mozumasu" },
      { name: "twitter:card", content: "summary_large_image" },
      // 登壇の一覧に無いデッキが検索結果から辿れないよう、クローラにも隠す
      ...(e.unlisted || e.study ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    [
      { property: "og:title", content: e.title },
      { property: "og:description", content: description },
      { name: "description", content: description },
    ],
  );

  if (cached) {
    // 同じ slug の古いハッシュは捨ててキャッシュが肥大化しないようにする
    rmSync(`${CACHE_DIR}/${e.slug}`, { recursive: true, force: true });
    cpSync(`dist/${e.slug}`, cached, { recursive: true });
  }
  if (save) savePrebuilt(e);
}

// ── 9. 一覧ページの生成 ─────────────────────────
// デッキの frontmatter docswell: と一致する RSS item は同じ登壇なので、デッキ側に寄せる
const linkedFromDecks = new Set(listed.filter((e) => e.docswell).map((e) => canonical(e.docswell)));
const listedDocswell = docswellItems.filter((d) => !linkedFromDecks.has(canonical(d.link)));
const listEntries = [...listed, ...listedDocswell, ...externalItems]
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

mkdirSync(`dist/${EXTERNAL_DIR}`, { recursive: true });
for (const x of externalItems) cpSync(`${EXTERNAL_DIR}/${x.image}`, `dist/${EXTERNAL_DIR}/${x.image}`);

const pageOpts = { siteUrl: SITE_URL, brand: BRAND, assetBase: indexOnly ? SITE_URL : "" };
writeFileSync("dist/index.html", renderIndex({ listEntries, ...pageOpts }));

// 勉強用のデッキとアイデアの一覧。登壇の一覧からはリンクしない
const byDate = (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
mkdirSync(`dist/${STUDY_DIR}`, { recursive: true });
writeFileSync(`dist/${STUDY_DIR}/index.html`, renderStudy({ listEntries: [...studies].sort(byDate), ...pageOpts }));
mkdirSync(`dist/${IDEAS_DIR}`, { recursive: true });
writeFileSync(`dist/${IDEAS_DIR}/index.html`, renderIdeas({ listEntries: [...ideas].sort(byDate), ...pageOpts }));
console.log(`dist/${STUDY_DIR}/index.html (${studies.length} 件) と dist/${IDEAS_DIR}/index.html (${ideas.length} 件) を生成`);
console.log(
  `\ndist/index.html を生成 (${listEntries.length} 件: デッキ ${listed.length} + docswell ${listedDocswell.length} + external ${externalItems.length})`,
);
