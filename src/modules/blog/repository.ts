import {
  WordpressClient,
  wordpressClient,
} from "@/infrastructure/wordpress/client";
import type { WordpressPost } from "@/infrastructure/wordpress/types";
import type { BlogPost } from "./types";

function mapPost(post: WordpressPost): BlogPost {
  const terms = post._embedded?.["wp:term"]?.flat() ?? [];

  return {
    id: post.id,
    slug: post.slug,
    title: post.title.rendered,
    excerpt: post.excerpt.rendered,
    content: post.content.rendered,
    publishedAt: post.date,
    updatedAt: post.modified,
    category: terms.find((term) => term.taxonomy === "category")?.name,
    featuredImage: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
  };
}

export class BlogRepository {
  constructor(private readonly client: WordpressClient = wordpressClient) {}

  async list(limit = 12): Promise<BlogPost[]> {
    try {
      const posts = await this.client.get<WordpressPost[]>(`/posts?per_page=${limit}&_embed=1`);
      return posts.map(mapPost);
    } catch {
      return [];
    }
  }

  async getBySlug(slug: string): Promise<BlogPost | null> {
    try {
      const posts = await this.client.get<WordpressPost[]>(`/posts?slug=${encodeURIComponent(slug)}&_embed=1`);
      return posts[0] ? mapPost(posts[0]) : null;
    } catch {
      return null;
    }
  }
}

export const blogRepository = new BlogRepository();
