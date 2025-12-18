import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getSortedPostsData } from "@/lib/posts";

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="py-12">
      <Container>
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Reciente
          </h1>
          <p className="text-lg text-gray-400">
            Explora las últimas publicaciones y tutoriales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPostsData.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </div>
  );
}
