import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { createPageMetadata } from "@/lib/metadata";
import { getBlogPost, getBlogPosts } from "@/services/blog.service";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return createPageMetadata({
      title: "Article not found",
      description: "The requested resource could not be found.",
      path: `/blog/${encodeURIComponent(slug)}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const otherPosts = (await getBlogPosts())
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <Header />
      <main id="main-content">
        <article>
          <header className="bg-[#f1f5ff] px-5 py-16 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-[900px]">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                <ArrowLeft size={16} />
                All resources
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-bold text-blue-700">
                  {post.category}
                </span>
                <span className="text-xs text-slate-500">
                  {post.readingTime}
                </span>
              </div>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#101b38] sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
                {post.summary}
              </p>
            </div>
          </header>

          <div className="px-5 py-14 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-[760px] space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-extrabold text-[#101b38]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[15px] leading-8 text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-7 text-slate-600">
                This article provides general information and is not a
                substitute for advice tailored to your device or situation.
              </div>
            </div>
          </div>
        </article>

        {otherPosts.length > 0 && (
          <section className="bg-[#f6f9ff] px-5 py-14 sm:px-8 lg:py-18">
            <div className="mx-auto max-w-[1100px]">
              <div className="mb-7 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-extrabold text-[#101b38]">
                  More resources
                </h2>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
                >
                  Browse all
                  <ArrowRight size={16} />
                </Link>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {otherPosts.map((item) => (
                  <BlogPostCard key={item.slug} post={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
