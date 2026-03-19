import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { useBreakingNews } from "../hooks/useQueries";

export default function BreakingTicker() {
  const { data: breaking } = useBreakingNews();

  if (!breaking || breaking.length === 0) return null;

  return (
    <div
      className="bg-news-red text-white flex items-center overflow-hidden py-1.5"
      data-ocid="breaking.panel"
    >
      <div className="flex-shrink-0 flex items-center gap-1.5 bg-red-900 px-3 py-0.5 font-semibold text-sm bengali-sans z-10">
        <Zap className="h-3.5 w-3.5 fill-white" />
        <span>ব্রেকিং</span>
      </div>
      <div className="flex-1 overflow-hidden relative">
        <div className="ticker-content inline-block text-sm bengali-sans px-4">
          {breaking.map((article, i) => (
            <span key={article.id}>
              <Link
                to="/news/$id"
                params={{ id: article.id }}
                className="hover:underline cursor-pointer"
              >
                {article.title}
              </Link>
              {i < breaking.length - 1 && (
                <span className="mx-4 opacity-60">●</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
