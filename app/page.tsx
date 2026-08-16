"use client";

import { useMemo, useState } from "react";
import posts from "./posts.json";

const fmt = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });
function formatDate(date: string) { return fmt.format(new Date(`${date}T12:00:00`)); }

export default function Home() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.toLocaleLowerCase("tr-TR").trim();
    return q ? posts.filter((post) => `${post.title} ${post.excerpt}`.toLocaleLowerCase("tr-TR").includes(q)) : posts;
  }, [query]);
  return (
    <main>
      <header className="site-header"><a className="brand" href="#top" aria-label="Ana sayfa">Bir dakika ara<span>.</span></a><a className="archive-link" href="#yazilar">Yazı arşivi <span aria-hidden="true">↓</span></a></header>
      <section className="hero" id="top">
        <p className="eyebrow">Cem Burak Engin’in teknik notları</p>
        <h1>Çözerken öğrendiklerim,<br/><em>unutmamak için yazdıklarım.</em></h1>
        <p className="intro">Sistem yönetimi, sunucular, veritabanları ve günlük teknik sorunlara dair yıllar içinde birikmiş kısa, doğrudan notlar.</p>
        <div className="stats"><span><strong>{posts.length}</strong> yazı</span><i></i><span><strong>2014–2020</strong> arşivi</span></div>
      </section>
      <section className="archive" id="yazilar">
        <div className="archive-heading"><div><p className="eyebrow">Tüm yazılar</p><h2>Arşiv</h2></div><label className="search"><span aria-hidden="true">⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Bir konu ara…" aria-label="Yazılarda ara" /></label></div>
        <div className="post-list">
          {filtered.map((post, index) => <a className="post-card" href={`/yazi/${post.slug}`} key={post.id}><span className="post-no">{String(index + 1).padStart(2, "0")}</span><div className="post-copy"><div className="post-meta"><time>{formatDate(post.date)}</time><span>{post.readingMinutes} dk okuma</span></div><h3>{post.title}</h3><p>{post.excerpt}{post.excerpt.length >= 220 ? "…" : ""}</p></div><span className="arrow" aria-hidden="true">↗</span></a>)}
          {!filtered.length && <p className="empty">Bu aramayla eşleşen bir yazı bulunamadı.</p>}
        </div>
      </section>
      <footer><a className="brand" href="#top">Bir dakika ara<span>.</span></a><p>Eski notlar, yeni ve sade bir evde.</p></footer>
    </main>
  );
}
