import { Skeleton } from "@/components/ui/skeleton";
import type { NewsArticle } from "../backend.d";
import NewsCard from "../components/NewsCard";
import { useAllArticles, useInitPortal } from "../hooks/useQueries";

interface HomePageProps {
  activeCategory: string;
}

export default function HomePage({ activeCategory }: HomePageProps) {
  useInitPortal();
  const { data: articles, isLoading } = useAllArticles();

  const filtered: NewsArticle[] =
    activeCategory === "সব"
      ? articles || []
      : (articles || []).filter((a) => a.category === activeCategory);

  const hero = filtered[0];
  const secondary = filtered.slice(1, 4);
  const rest = filtered.slice(4);

  if (isLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-6" data-ocid="home.page">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Skeleton className="h-96 w-full rounded" />
          </div>
          <div className="grid grid-cols-1 gap-4">
            <Skeleton className="h-44 w-full rounded" />
            <Skeleton className="h-44 w-full rounded" />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <Skeleton key={n} className="h-48 w-full rounded" />
          ))}
        </div>
      </main>
    );
  }

  if (filtered.length === 0) {
    return (
      <main
        className="max-w-7xl mx-auto px-4 py-12 text-center"
        data-ocid="home.empty_state"
      >
        <div className="text-6xl mb-4">📰</div>
        <p className="text-lg text-muted-foreground bengali-sans">
          এই বিভাগে কোনো খবর নেই।
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-4" data-ocid="home.page">
      {/* Hero + secondary grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
        {hero && (
          <div className="md:col-span-7">
            <NewsCard article={hero} variant="hero" index={0} />
          </div>
        )}
        <div className="md:col-span-5 grid grid-cols-1 gap-3">
          {secondary.map((article, i) => (
            <NewsCard
              key={article.id}
              article={article}
              variant="medium"
              index={i + 1}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-4">
        <div className="h-1 w-6 bg-news-red rounded" />
        <h2 className="font-bold text-base bengali-serif text-foreground">
          {activeCategory === "সব" ? "সর্বশেষ সংবাদ" : activeCategory}
        </h2>
        <div className="flex-1 h-px bg-border" />
      </div>

      {rest.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {rest.map((article, i) => (
            <NewsCard
              key={article.id}
              article={article}
              variant="small"
              index={i + 4}
            />
          ))}
        </div>
      )}
    </main>
  );
}
