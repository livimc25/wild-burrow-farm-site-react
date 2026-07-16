import { Link } from 'react-router';
import { blogPosts } from './blogPosts';

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-primary">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">From the farm</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Our latest stories</h1>
          <p className="mt-4 max-w-2xl text-lg text-primary/80">
            Discover the rhythm of the season, the people behind the harvest, and the simple joy of sharing good food.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-2xl border border-primary/10 bg-primary/5 p-8 shadow-sm">
              <p className="text-sm font-medium text-secondary">{post.date}</p>
              <h2 className="mt-3 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-4 text-base leading-7 text-primary/80">{post.excerpt}</p>
              <Link
                to={`/blog/${post.slug}`}
                className="mt-6 inline-flex items-center font-semibold text-secondary transition hover:text-primary"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
