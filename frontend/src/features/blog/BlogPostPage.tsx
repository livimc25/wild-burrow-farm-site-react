import { Link, useParams } from 'react-router';
import { blogPosts } from './blogPosts';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-white px-6 py-16 text-primary">
        <div className="mx-auto max-w-3xl rounded-2xl border border-primary/10 bg-primary/5 p-8 text-center">
          <h1 className="text-3xl font-semibold">Post not found</h1>
          <p className="mt-3 text-primary/80">The article you are looking for is not available.</p>
          <Link to="/blog" className="mt-6 inline-flex font-semibold text-secondary hover:text-primary">
            Back to blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-primary">
      <article className="mx-auto max-w-3xl rounded-3xl border border-primary/10 bg-primary/5 p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">{post.date}</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{post.title}</h1>
        <p className="mt-6 text-lg leading-8 text-primary/80">{post.excerpt}</p>

        <div className="mt-8 space-y-5 text-base leading-8 text-primary/80">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <Link to="/blog" className="mt-10 inline-flex font-semibold text-secondary transition hover:text-primary">
          ← Back to all posts
        </Link>
      </article>
    </main>
  );
}
