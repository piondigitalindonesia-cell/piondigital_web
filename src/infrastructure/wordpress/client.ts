import { env } from "@/lib/env";

export class WordpressClient {
  constructor(private readonly baseUrl = env.wordpressApiUrl) {}

  async get<T>(path: string, revalidate = 300): Promise<T> {
    if (!this.baseUrl) {
      throw new Error("WORDPRESS_API_URL is not configured.");
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      next: { revalidate },
    });

    if (!response.ok) {
      throw new Error(`WordPress request failed: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  }
}

export const wordpressClient = new WordpressClient();
