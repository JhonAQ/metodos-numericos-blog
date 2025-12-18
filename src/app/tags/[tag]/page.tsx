import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getAllTags, getSortedPostsData } from "@/lib/posts";
import { Tag } from "lucide-react";

export async function generateStaticParams() {
  const tags = getAllTags();
  return Object.keys(tags).map((tag) => ({
    tag: tag,
  }));
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  // Decode the tag in case it has special characters or spaces (though usually slugs are clean)
  const decodedTag = decodeURIComponent(tag);

  const allPosts = getSortedPostsData();
  const filteredPosts = allPosts.filter((post) =>
    post.tags?.includes(decodedTag)
  );

  return (
    <Container className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-500/10 rounded-full">
          <Tag className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-4xl font-bold text-white">
          Etiqueta: <span className="text-blue-400">{decodedTag}</span>
        </h1>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-slate-400 text-lg">
          No se encontraron publicaciones con esta etiqueta.
        </p>
      )}
    </Container>
  );
}
