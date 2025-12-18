import { getPostData, getAllPostSlugs } from "@/lib/posts";
import { Container } from "@/components/Container";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Calendar, Clock, Tag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export async function generateStaticParams() {
  const paths = getAllPostSlugs();
  return paths.map((path) => ({
    slug: path.params.slug,
  }));
}

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let postData;
  try {
    postData = await getPostData(slug);
  } catch (error) {
    notFound();
  }

  return (
    <article className="py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-10 text-center">
            <div className="flex items-center justify-center gap-4 text-sm text-gray-400 mb-6">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <time dateTime={postData.date}>{postData.date}</time>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {postData.title}
            </h1>

            <div className="flex flex-wrap justify-center gap-2">
              {postData.tags?.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </header>

          {/* Featured Image */}
          {postData.image && (
            <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-video relative bg-slate-800">
              {/* In a real app, use Next.js Image component */}
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${postData.image})` }}
              />
            </div>
          )}

          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-white prose-code:text-primary prose-pre:bg-slate-900 prose-pre:border prose-pre:border-white/10">
            <MDXRemote
              source={postData.content}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkMath],
                  rehypePlugins: [rehypeKatex],
                },
              }}
            />
          </div>
        </div>
      </Container>
    </article>
  );
}
