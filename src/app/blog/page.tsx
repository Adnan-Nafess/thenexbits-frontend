import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { createPageMetadata } from "@/lib/metadata";
import { getBlogPosts } from "@/services/blog.service";

export const metadata = createPageMetadata({
  title: "Digital Safety Resources",
  description:
    "Read practical guides about safer downloads, device updates and online security habits.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-[#f1f5ff] px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[1100px]">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              THE NEXBIT RESOURCES
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-5xl lg:text-6xl">
              Practical guidance for a safer digital life.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Clear, general-purpose information about device security,
              downloads and safer online habits.
            </p>
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-[1100px]">
            {posts.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <BlogPostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
                No resources are currently available.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
