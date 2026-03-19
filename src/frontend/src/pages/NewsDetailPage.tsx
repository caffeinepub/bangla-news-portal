import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Clock, User } from "lucide-react";
import { useArticleById } from "../hooks/useQueries";

function formatBengaliDate(timestamp: bigint): string {
  const date = new Date(Number(timestamp) / 1_000_000);
  return date.toLocaleDateString("bn-BD", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const CATEGORY_COLORS: Record<string, string> = {
  রাজনীতি: "bg-blue-100 text-blue-700",
  খেলাধুলা: "bg-green-100 text-green-700",
  বিনোদন: "bg-purple-100 text-purple-700",
  আন্তর্জাতিক: "bg-orange-100 text-orange-700",
  প্রযুক্তি: "bg-cyan-100 text-cyan-700",
  ব্যবসা: "bg-yellow-100 text-yellow-700",
};

export default function NewsDetailPage() {
  const { id } = useParams({ from: "/_siteLayout/news/$id" });
  const { data: article, isLoading } = useArticleById(id);

  if (isLoading) {
    return (
      <main
        className="max-w-3xl mx-auto px-4 py-8"
        data-ocid="newsdetail.loading_state"
      >
        <Skeleton className="h-8 w-24 mb-6" />
        <Skeleton className="h-12 w-full mb-3" />
        <Skeleton className="h-6 w-48 mb-6" />
        <Skeleton className="h-72 w-full mb-6 rounded" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Skeleton key={n} className="h-5 w-full" />
          ))}
        </div>
      </main>
    );
  }

  if (!article) {
    return (
      <main
        className="max-w-3xl mx-auto px-4 py-12 text-center"
        data-ocid="newsdetail.error_state"
      >
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-lg text-muted-foreground bengali-sans">
          খবরটি পাওয়া যায়নি।
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 text-news-red hover:underline bengali-sans"
          data-ocid="newsdetail.back_link"
        >
          <ArrowLeft className="h-4 w-4" />
          হোমপেজে ফিরুন
        </Link>
      </main>
    );
  }

  const catColor =
    CATEGORY_COLORS[article.category] || "bg-gray-100 text-gray-700";

  return (
    <main className="max-w-3xl mx-auto px-4 py-6" data-ocid="newsdetail.page">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-news-red transition-colors mb-5 bengali-sans"
        data-ocid="newsdetail.back_link"
      >
        <ArrowLeft className="h-4 w-4" />
        সংবাদ তালিকায় ফিরুন
      </Link>

      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded bengali-sans ${catColor}`}
        >
          {article.category}
        </span>
        {article.isBreaking && (
          <span className="text-xs font-medium px-2 py-0.5 rounded bg-news-red text-white bengali-sans">
            ব্রেকিং
          </span>
        )}
      </div>

      <h1 className="text-2xl md:text-3xl font-bold bengali-serif leading-snug text-foreground mb-4">
        {article.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground bengali-sans mb-5">
        <div className="flex items-center gap-1.5">
          <User className="h-4 w-4" />
          <span>{article.author}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          <span>{formatBengaliDate(article.createdAt)}</span>
        </div>
      </div>

      <p className="text-base text-muted-foreground bengali-sans italic border-l-4 border-news-red pl-4 mb-6">
        {article.summary}
      </p>

      {article.imageUrl ? (
        <div className="mb-6 rounded overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full object-cover max-h-96"
          />
        </div>
      ) : (
        <div
          className="mb-6 rounded bg-rose-50 flex items-center justify-center"
          style={{ height: "240px" }}
        >
          <span className="text-6xl opacity-30">📰</span>
        </div>
      )}

      <div className="prose prose-lg max-w-none bengali-sans text-foreground">
        {article.content.split("\n").map((para, i) =>
          para.trim() ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: paragraph index is stable
            <p key={i} className="mb-4 leading-relaxed text-base">
              {para}
            </p>
          ) : null,
        )}
      </div>
    </main>
  );
}
