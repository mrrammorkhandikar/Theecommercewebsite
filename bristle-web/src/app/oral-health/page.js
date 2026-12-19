import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { getConcerns } from "@/services/catalogService";
import { getArticles } from "@/services/contentService";

export const metadata = { title: "Oral health" };

export default async function OralHealthPage() {
  const [concerns, articles] = await Promise.all([getConcerns(), getArticles()]);

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="Education"
        title="Oral health needs"
        description="Use these collections to discover products. This content is educational and does not diagnose or treat medical conditions."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {concerns.map((concern) => (
          <Link key={concern.id} href={`/oral-health/${concern.slug}`} className="surface-card p-5">
            <h2 className="text-2xl">{concern.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{concern.summary}</p>
          </Link>
        ))}
      </div>
      <section className="mt-12">
        <h2 className="text-3xl">Educational notes</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="surface-card p-5">
              <h3 className="text-xl">{article.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{article.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
