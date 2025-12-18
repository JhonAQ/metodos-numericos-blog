import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getSortedPostsData } from "@/lib/posts";
import { BookOpen } from "lucide-react";

export const metadata = {
  title: "Blog - Métodos Numéricos",
  description: "Todos los artículos sobre métodos numéricos y matemáticas.",
};

export default function BlogPage() {
  const allPostsData = getSortedPostsData();

  return (
    <Container className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-500/10 rounded-full">
          <BookOpen className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-4xl font-bold text-white">
          Todas las Publicaciones
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allPostsData.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </Container>
  );
}
