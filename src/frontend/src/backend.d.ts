import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NewsArticle {
    id: string;
    title: string;
    content: string;
    isPublished: boolean;
    createdAt: Time;
    isBreaking: boolean;
    author: string;
    summary: string;
    updatedAt: Time;
    imageUrl: string;
    category: string;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createArticle(article: NewsArticle): Promise<void>;
    deleteArticle(id: string): Promise<void>;
    getAllPublishedArticles(): Promise<Array<NewsArticle>>;
    getArticleById(id: string): Promise<NewsArticle | null>;
    getBreakingNewsArticles(): Promise<Array<NewsArticle>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPublishedArticlesByCategory(category: string): Promise<Array<NewsArticle>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeBengalNewsPortal(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleBreakingNews(id: string): Promise<void>;
    togglePublishedStatus(id: string): Promise<void>;
    updateArticle(id: string, updatedArticle: NewsArticle): Promise<void>;
}
