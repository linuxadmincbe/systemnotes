import type { Metadata } from "next";
import { notFound } from "next/navigation";
import posts from "../../posts.json";
type Props = { params: Promise<{ slug: string }> };
const fmt = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });
export function generateStaticParams() { return posts.map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const post = posts.find((item) => item.slug === slug); if (!post) return {}; return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, images: [] }, twitter: { title: post.title, description: post.excerpt, images: [] } }; }
export default async function Article({ params }: Props) {
  const { slug } = await params; const index = posts.findIndex((item) => item.slug === slug); const post = posts[index]; if (!post) notFound(); const next = posts[index + 1];
  return <main><header className="site-header article-nav"><a className="brand" href="/">Bir dakika ara<span>.</span></a><a className="archive-link" href="/#yazilar"><span aria-hidden="true">←</span> Tüm yazılar</a></header><article className="article"><header className="article-header"><p className="eyebrow">Teknik not</p><h1>{post.title}</h1><div className="article-meta"><time>{fmt.format(new Date(`${post.date}T12:00:00`))}</time><span>{post.readingMinutes} dk okuma</span></div></header><div className="article-body" dangerouslySetInnerHTML={{ __html: post.content }} />{next && <a className="next-post" href={`/yazi/${next.slug}`}><span>Sıradaki yazı</span><strong>{next.title}</strong><i aria-hidden="true">→</i></a>}</article><footer><a className="brand" href="/">Bir dakika ara<span>.</span></a><p>Eski notlar, yeni ve sade bir evde.</p></footer></main>;
}
