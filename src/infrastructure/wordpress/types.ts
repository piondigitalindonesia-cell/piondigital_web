export type WordpressPost = {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
    "wp:term"?: Array<
      Array<{
        name: string;
        taxonomy: string;
      }>
    >;
  };
};

export type WordpressPage = {
  id: number;
  slug: string;
  modified: string;
  title: { rendered: string };
  content: { rendered: string };
};
