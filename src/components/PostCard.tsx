import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { PostData } from "@/lib/posts";

export function PostCard({ post }: { post: Omit<PostData, "content"> }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className="h-full flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        {/* Image Placeholder or Actual Image */}
        <div className="aspect-video w-full bg-gradient-to-br from-slate-800 to-slate-700 relative overflow-hidden">
          {post.image ? (
            // In a real app, use Next.js Image component
            <div
              className="w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
              style={{ backgroundImage: `url(${post.image})` }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-600">
              <span className="text-4xl opacity-20 font-bold">IMG</span>
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <time dateTime={post.date}>{post.date}</time>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>5 min read</span>
            </div>
          </div>

          <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h2>

          <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-grow">
            {post.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium border border-primary/20"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
