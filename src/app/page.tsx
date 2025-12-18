import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getSortedPostsData } from "@/lib/posts";
import { Fish } from "lucide-react";

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative py-20 flex flex-col items-center justify-center text-center">
        <div className="mb-8 relative">
          <div className="w-32 h-32 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse absolute inset-0 blur-xl"></div>
          <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center border-4 border-slate-700 relative z-10 shadow-2xl">
            <Fish className="w-16 h-16 text-blue-400" />
          </div>
        </div>

        <h1 className="text-5xl font-bold tracking-tight mb-4 text-white">
          Blowfish
        </h1>
        <p className="text-xl text-gray-400 max-w-lg mx-auto">
          A powerful, lightweight theme for Hugo. Now on Next.js.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#"
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors"
          >
            Get Started
          </a>
          <a
            href="#"
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium transition-colors border border-slate-700"
          >
            Documentation
          </a>
        </div>
      </div>

      <Container>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Reciente</h2>
          <a href="/blog" className="text-sm text-blue-400 hover:text-blue-300">
            Ver todo →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPostsData.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </div>
  );
}
