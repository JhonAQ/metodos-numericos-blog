import { Container } from "@/components/Container";
import { getAllTags } from "@/lib/posts";
import Link from "next/link";
import { Tag } from "lucide-react";

export default function Tags() {
  const tags = getAllTags();
  const sortedTags = Object.keys(tags).sort((a, b) => tags[b] - tags[a]);

  return (
    <Container className="py-12">
      <h1 className="text-4xl font-bold mb-8 text-white">Etiquetas</h1>

      <div className="flex flex-wrap gap-4">
        {sortedTags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg hover:border-blue-500 hover:bg-slate-700 transition-all group"
          >
            <Tag className="w-4 h-4 text-blue-400 group-hover:text-blue-300" />
            <span className="text-lg text-slate-200 group-hover:text-white">
              {tag}
            </span>
            <span className="ml-2 px-2 py-0.5 text-xs bg-slate-900 rounded-full text-slate-400">
              {tags[tag]}
            </span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
