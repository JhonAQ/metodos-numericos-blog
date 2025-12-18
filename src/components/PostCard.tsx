import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { PostData } from "@/lib/posts";

export function PostCard({ post }: { post: Omit<PostData, "content"> }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className="h-full flex flex-col bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1">
        {/* Image Placeholder or Actual Image */}
        <div className="aspect-[16/9] w-full bg-slate-900 relative overflow-hidden">
          {post.image ? (
            <div
              className="w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
              style={{ backgroundImage: `url(${post.image})` }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
               {/* Abstract pattern for placeholder */}
               <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
               <span className="text-4xl font-bold text-slate-700 select-none">IMG</span>
            </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <h2 className="text-xl font-bold mb-3 text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-2">
            {post.title}
          </h2>

          <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <time dateTime={post.date}>{post.date}</time>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>5 min read</span>
            </div>
          </div>

          <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-grow leading-relaxed">
            {post.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-700/50">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-medium bg-blue-500/10 text-blue-300 rounded-md border border-blue-500/20"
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