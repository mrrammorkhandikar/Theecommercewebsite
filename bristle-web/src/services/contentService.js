import { articles } from "@/data/articles";
import { faqs } from "@/data/faqs";
import { legalPages } from "@/data/legal";

export async function getFaqs() {
  return faqs;
}

export async function getArticles() {
  return articles;
}

export async function getArticleBySlug(slug) {
  return articles.find((article) => article.slug === slug) || null;
}

export async function getLegalPage(slug) {
  return legalPages[slug] || null;
}
