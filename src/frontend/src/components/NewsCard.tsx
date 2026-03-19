import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import type { NewsArticle } from "../backend.d";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "hero" | "medium" | "small" | "list";
  index?: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  রাজনীতি: "bg-blue-100 text-blue-700",
  খেলাধুলা: "bg-green-100 text-green-700",
  বিনোদন: "bg-purple-100 text-purple-700",
  আন্তর্জাতিक: "bg-orange-100 text-orange-700",
  প্রযুক্তি: "bg-cyan-100 text-cyan-700",
  ব্যবসা: "bg-yellow-100 text-yellow-700",
};

const IMAGE_PLACEHOLDER_COLORS = [
  "bg-slate-200",
  "bg-rose-100",
  "bg-sky-100",
  "bg-amber-100",
  "bg-emerald-100",
  "bg-violet-100",
];

function formatBengaliDate(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ImagePlaceholder({
  index,
  className,
}: { index: number; className?: string }) {
  const color =
    IMAGE_PLACEHOLDER_COLORS[index % IMAGE_PLACEHOLDER_COLORS.length];
  return (
    <div
      className={`${color} flex items-center justify-center ${className || ""}`}
    >
      <span className="text-4xl opacity-30">📰</span>
    </div>
  );
}

export default function NewsCard({
  article,
  variant = "small",
  index = 0,
}: NewsCardProps) {
  const catColor =
    CATEGORY_COLORS[article.category] || "bg-gray-100 text-gray-700";
  const date = formatBengaliDate(article.createdAt);

  if (variant === "hero") {
    return (
      <Link
        to="/news/$id"
        params={{ id: article.id }}
        className="block group news-card"
        data-ocid={`news.item.${index + 1}`}
      >
        <div
          className="relative overflow-hidden bg-gray-100"
          style={{ height: "400px" }}
        >
          {article.imageUrl ? (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <ImagePlaceholder index={index} className="w-full h-full" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded ${catColor}`}
              >
                {article.category}
              </span>
              {article.isBreaking && (
                <span className="text-xs font-medium px-2 py-0.5 rounded bg-news-red text-white">
                  ব্রেকিং
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-bold bengali-serif leading-snug line-clamp-3 group-hover:underline">
              {article.title}
            </h1>
            <p className="mt-2 text-sm opacity-80 line-clamp-2 bengali-sans">
              {article.summary}
            </p>
            <div className="flex items-center gap-3 mt-3 text-xs opacity-70 bengali-sans">
              <span>{article.author}</span>
              <span>•</span>
              <Clock className="h-3 w-3" />
              <span>{date}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "medium") {
    return (
      <Link
        to="/news/$id"
        params={{ id: article.id }}
        className="block group news-card border border-border bg-card rounded overflow-hidden"
        data-ocid={`news.item.${index + 1}`}
      >
        <div
          className="overflow-hidden bg-gray-100"
          style={{ height: "180px" }}
        >
          {article.imageUrl ? (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <ImagePlaceholder index={index} className="w-full h-full" />
          )}
        </div>
        <div className="p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span
              className={`text-xs font-medium px-1.5 py-0.5 rounded ${catColor}`}
            >
              {article.category}
            </span>
            {article.isBreaking && (
              <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-news-red text-white">
                ব্রেকিং
              </span>
            )}
          </div>
          <h3 className="font-semibold bengali-serif text-sm leading-snug line-clamp-3 group-hover:text-news-red transition-colors">
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2 bengali-sans">
            {article.summary}
          </p>
          <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground bengali-sans">
            <Clock className="h-3 w-3" />
            <span>{date}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "list") {
    return (
      <Link
        to="/news/$id"
        params={{ id: article.id }}
        className="flex gap-3 group py-2.5 border-b border-border last:border-0 news-card"
        data-ocid={`news.item.${index + 1}`}
      >
        <div
          className="flex-shrink-0 overflow-hidden rounded"
          style={{ width: "80px", height: "60px" }}
        >
          {article.imageUrl ? (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlaceholder index={index} className="w-full h-full rounded" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <span
            className={`text-xs font-medium px-1.5 py-0.5 rounded ${catColor}`}
          >
            {article.category}
          </span>
          <h4 className="mt-1 text-sm font-medium bengali-serif leading-snug line-clamp-2 group-hover:text-news-red transition-colors">
            {article.title}
          </h4>
          <span className="text-xs text-muted-foreground bengali-sans">
            {date}
          </span>
        </div>
      </Link>
    );
  }

  // small (default)
  return (
    <Link
      to="/news/$id"
      params={{ id: article.id }}
      className="block group news-card"
      data-ocid={`news.item.${index + 1}`}
    >
      <div
        className="overflow-hidden rounded bg-gray-100"
        style={{ height: "130px" }}
      >
        {article.imageUrl ? (
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <ImagePlaceholder index={index} className="w-full h-full rounded" />
        )}
      </div>
      <div className="mt-2">
        <span
          className={`text-xs font-medium px-1.5 py-0.5 rounded ${catColor}`}
        >
          {article.category}
        </span>
        <h4 className="mt-1.5 text-sm font-semibold bengali-serif leading-snug line-clamp-2 group-hover:text-news-red transition-colors">
          {article.title}
        </h4>
        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground bengali-sans">
          <Clock className="h-3 w-3" />
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}
