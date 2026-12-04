import Link from "next/link";
import { blogRepository } from "@/modules/blog/repository";

export default async function BlogPage() {
  const posts = await blogRepository.list();

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <p className="text-sm font-semibold uppercase text-sky-700">Insight</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-950">Blog PionDigital</h1>
      {posts.length === 0 ? (
        <p className="mt-8 max-w-xl text-slate-600">
          Artikel akan ditampilkan setelah `WORDPRESS_API_URL` dikonfigurasi dan WordPress terhubung.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.id} className="border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950" dangerouslySetInnerHTML={{ __html: post.title }} />
              <div className="mt-3 text-slate-600" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-block text-sm font-semibold text-sky-700">
                Baca artikel
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
