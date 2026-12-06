import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import type { BlogPost } from "@/services/blog.service";

type Props = {
  post: BlogPost;
};

export default function BlogPostCard({ post }: Props) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
          {post.category}
        </span>
        <span className="text-xs text-slate-500">{post.readingTime}</span>
      </div>
      <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f2f7ff] text-blue-600">
        <BookOpen size={21} />
      </div>
      <h2 className="mt-5 text-xl font-extrabold leading-snug text-[#101b38]">
        {post.title}
      </h2>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
        {post.summary}
      </p>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
      >
        Read article
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
