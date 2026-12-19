import Image from "next/image";
import Link from "next/link";
import Button from "@/components/common/Button";
import FadeIn from "@/components/common/FadeIn";
import ProductGrid from "@/components/product/ProductGrid";
import NewsletterForm from "@/components/home/NewsletterForm";
import { brand } from "@/config/brand";
import {
  getCategories,
  getConcerns,
  getFeaturedBundles,
  getFeaturedProducts,
  getBrands,
  getSubscriptionPlans,
} from "@/services/catalogService";
import { getArticles } from "@/services/contentService";
import { formatCurrency } from "@/utils/currency";

export const metadata = {
  title: {
    absolute: brand.seo.defaultTitle,
  },
  description: brand.description,
};

export default async function HomePage() {
  const [categories, concerns, products, bundles, plans, brands, articles] = await Promise.all([
    getCategories(),
    getConcerns(),
    getFeaturedProducts(8),
    getFeaturedBundles(),
    getSubscriptionPlans(),
    getBrands(),
    getArticles(),
  ]);

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-2">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Individual shopping</p>
            <h1 className="mt-3 text-4xl leading-tight md:text-6xl">Oral care, curated for everyday routines.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              {brand.tagline} Shop products, explore quarterly kits, or enquire about clinic and wholesale supply.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/shop">Shop products</Button>
              <Button href="/subscriptions" variant="outline">
                View quarterly kits
              </Button>
            </div>
          </FadeIn>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-background">
            <Image src="/images/hero/home-hero.svg" alt="Placeholder oral care campaign image" fill className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <h2 className="text-3xl">Shop by category</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/category/${category.slug}`} className="surface-card overflow-hidden">
                <div className="relative aspect-[4/3] bg-background">
                  <Image src={category.image} alt="" fill className="object-cover" sizes="25vw" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-surface">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-3xl">Featured products</h2>
            <Link href="/shop" className="text-sm font-semibold text-primary">
              View all
            </Link>
          </div>
          <ProductGrid products={products} />
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <h2 className="text-3xl">Shop by oral health concern</h2>
          <p className="mt-3 max-w-2xl text-muted">
            These collections help with product discovery. They are not diagnoses or treatment claims.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {concerns.map((concern) => (
              <Link key={concern.id} href={`/oral-health/${concern.slug}`} className="surface-card p-5">
                <h3 className="text-xl">{concern.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{concern.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-primary text-white">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Subscription shopping</p>
            <h2 className="mt-3 text-4xl">Quarterly oral care kits</h2>
            <p className="mt-4 max-w-xl leading-7 text-secondary">
              Choose a predefined kit, review the products inside, and decide between a one-time three-month purchase or a subscription delivered every three months.
            </p>
            <div className="mt-6">
              <Button href="/subscriptions" variant="secondary">
                Explore subscription plans
              </Button>
            </div>
          </div>
          <div className="grid gap-4">
            {plans.slice(0, 3).map((plan) => (
              <Link key={plan.id} href={`/subscriptions/${plan.slug}`} className="rounded-[var(--radius-md)] bg-white/10 p-4">
                <h3 className="text-xl text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-secondary">
                  Subscription {formatCurrency(plan.subscriptionPrice)} per delivery · every 3 months
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <h2 className="text-3xl">Featured oral care bundles</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {bundles.map((bundle) => (
              <Link key={bundle.id} href={`/bundles/${bundle.slug}`} className="surface-card p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-muted">One-time bundle</p>
                <h3 className="mt-2 text-xl">{bundle.name}</h3>
                <p className="mt-2 text-sm text-muted">{bundle.description}</p>
                <p className="mt-4 font-semibold">{formatCurrency(bundle.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-surface">
        <div className="container-page">
          <h2 className="text-3xl">How quarterly subscriptions work</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["1. Choose a kit", "Select a predefined oral care kit and review the products and quantities included."],
              ["2. Pick one-time or subscribe", "A one-time kit is a single three-month purchase. A subscription repeats every three months."],
              ["3. Manage later", "Account pages preview pause, resume, and cancellation. No recurring billing is processed in this demo."],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-[var(--radius-md)] border border-border p-5">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Wholesale shopping</p>
            <h2 className="mt-3 text-4xl">Supply for clinics, pharmacies, and retailers</h2>
            <p className="mt-4 leading-7 text-muted">
              Business buyers can preview minimum order quantities, demonstration tier pricing, and request a quotation. Wholesale enquiries stay separate from consumer checkout.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/wholesale">Visit wholesale</Button>
              <Button href="/wholesale/quote" variant="outline">
                Request a quotation
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]">
            <Image src="/images/hero/wholesale-hero.svg" alt="Placeholder wholesale image" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-space bg-surface">
        <div className="container-page">
          <h2 className="text-3xl">Demonstration brands</h2>
          <p className="mt-3 max-w-2xl text-muted">
            These fictional brands are used so catalogue prices and claims are not presented as facts about real companies.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {brands.map((item) => (
              <div key={item.id} className="rounded-[var(--radius-md)] border border-border p-5">
                <h3 className="text-xl">{item.name}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page">
          <h2 className="text-3xl">Oral health notes</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {articles.map((article) => (
              <Link key={article.slug} href="/oral-health" className="surface-card p-5">
                <h3 className="text-xl">{article.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-secondary/40">
        <div className="container-page max-w-3xl">
          <h2 className="text-3xl">Newsletter preview</h2>
          <p className="mt-3 text-muted">This form stores a demonstration reference only. No email is sent.</p>
          <div className="mt-6">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
