import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const posts = JSON.parse(fs.readFileSync(path.join(root, "app/posts.json"), "utf8"));
const css = fs.readFileSync(path.join(root, "app/globals.css"), "utf8").replace(/^@import[^;]+;\s*/m, "");

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const formatDate = (value) => new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
const shell = ({ title, description, body, canonical = "/", article = false }) => `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${canonical}"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/styles.css">
<meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:image" content="/og.png">
</head><body>${body}</body></html>`;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "styles.css"), css);
for (const file of ["favicon.svg", "og.png"]) fs.copyFileSync(path.join(root, "public", file), path.join(out, file));
fs.cpSync(path.join(root, "public/uploads"), path.join(out, "uploads"), { recursive: true });

const cards = posts.map((post, index) => `<a class="post-card" href="/yazi/${escapeHtml(post.slug)}/" data-search="${escapeHtml(`${post.title} ${post.excerpt}`.toLocaleLowerCase("tr-TR"))}"><span class="post-no">${String(index + 1).padStart(2, "0")}</span><div class="post-copy"><div class="post-meta"><time>${formatDate(post.date)}</time><span>${post.readingMinutes} dk okuma</span></div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.excerpt)}${post.excerpt.length >= 220 ? "…" : ""}</p></div><span class="arrow" aria-hidden="true">↗</span></a>`).join("");
const home = `<main><header class="site-header"><a class="brand" href="#top">Bir dakika ara<span>.</span></a><a class="archive-link" href="#yazilar">Yazı arşivi <span>↓</span></a></header><section class="hero" id="top"><p class="eyebrow">Cem Burak Engin’in teknik notları</p><h1>Çözerken öğrendiklerim,<br><em>unutmamak için yazdıklarım.</em></h1><p class="intro">Sistem yönetimi, sunucular, veritabanları ve günlük teknik sorunlara dair yıllar içinde birikmiş kısa, doğrudan notlar.</p><div class="stats"><span><strong>${posts.length}</strong> yazı</span><i></i><span><strong>2014–2020</strong> arşivi</span></div></section><section class="archive" id="yazilar"><div class="archive-heading"><div><p class="eyebrow">Tüm yazılar</p><h2>Arşiv</h2></div><label class="search"><span>⌕</span><input id="search" placeholder="Bir konu ara…" aria-label="Yazılarda ara"></label></div><div class="post-list" id="posts">${cards}<p class="empty" id="empty" hidden>Bu aramayla eşleşen bir yazı bulunamadı.</p></div></section><footer><a class="brand" href="#top">Bir dakika ara<span>.</span></a><p>Eski notlar, yeni ve sade bir evde.</p></footer></main><script src="/search.js" defer></script>`;
fs.writeFileSync(path.join(out, "index.html"), shell({ title: "Bir dakika ara.", description: "Cem Burak Engin'in sistem yönetimi, sunucular ve veritabanları üzerine teknik not arşivi.", body: home }));
fs.writeFileSync(path.join(out, "search.js"), `const input=document.querySelector('#search'),cards=[...document.querySelectorAll('.post-card')],empty=document.querySelector('#empty');input.addEventListener('input',()=>{const q=input.value.toLocaleLowerCase('tr-TR').trim();let n=0;cards.forEach(c=>{const show=!q||c.dataset.search.includes(q);c.hidden=!show;if(show)n++});empty.hidden=n!==0});`);

posts.forEach((post, index) => {
  const next = posts[index + 1];
  const body = `<main><header class="site-header article-nav"><a class="brand" href="/">Bir dakika ara<span>.</span></a><a class="archive-link" href="/#yazilar"><span>←</span> Tüm yazılar</a></header><article class="article"><header class="article-header"><p class="eyebrow">Teknik not</p><h1>${escapeHtml(post.title)}</h1><div class="article-meta"><time>${formatDate(post.date)}</time><span>${post.readingMinutes} dk okuma</span></div></header><div class="article-body">${post.content}</div>${next ? `<a class="next-post" href="/yazi/${escapeHtml(next.slug)}/"><span>Sıradaki yazı</span><strong>${escapeHtml(next.title)}</strong><i>→</i></a>` : ""}</article><footer><a class="brand" href="/">Bir dakika ara<span>.</span></a><p>Eski notlar, yeni ve sade bir evde.</p></footer></main>`;
  const dir = path.join(out, "yazi", post.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), shell({ title: `${post.title} · Bir dakika ara.`, description: post.excerpt, body, canonical: `/yazi/${post.slug}/`, article: true }));
});

fs.writeFileSync(path.join(out, "_headers"), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);
console.log(`${posts.length} makale ile statik site oluşturuldu: ${out}`);
