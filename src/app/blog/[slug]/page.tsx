import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogRepository } from "@/modules/blog/repository";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await blogRepository.getBySlug(slug);

  return post
    ? { title: post.title, description: post.excerpt.replace(/<[^>]*>/g, "").slice(0, 160) }
    : { title: "Artikel tidak ditemukan" };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await blogRepository.getBySlug(slug);

  if (!post) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-bold text-slate-950" dangerouslySetInnerHTML={{ __html: post.title }} />
      <div className="cms-content mt-8 text-slate-700" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
