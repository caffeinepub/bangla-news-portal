import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { NewsArticle } from "../backend.d";
import { useActor } from "./useActor";

export function useInitPortal() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["init"],
    queryFn: async () => {
      if (!actor) return null;
      await actor.initializeBengalNewsPortal();
      return true;
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
    retry: false,
  });
}

export function useAllArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle[]>({
    queryKey: ["articles", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBreakingNews() {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle[]>({
    queryKey: ["articles", "breaking"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBreakingNewsArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useArticlesByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle[]>({
    queryKey: ["articles", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedArticlesByCategory(category);
    },
    enabled: !!actor && !isFetching && category !== "সব",
  });
}

export function useArticleById(id: string) {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle | null>({
    queryKey: ["articles", "detail", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getArticleById(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllArticlesAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<NewsArticle[]>({
    queryKey: ["articles", "admin"],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.getAllPublishedArticles();
      return all;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (article: NewsArticle) => {
      if (!actor) throw new Error("Not connected");
      return actor.createArticle(article);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useUpdateArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      article,
    }: { id: string; article: NewsArticle }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateArticle(id, article);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useDeleteArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteArticle(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useToggleBreaking() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.toggleBreakingNews(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useTogglePublished() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.togglePublishedStatus(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}
