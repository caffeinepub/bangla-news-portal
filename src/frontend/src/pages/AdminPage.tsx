import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useQueryClient } from "@tanstack/react-query";
import {
  BarChart2,
  Edit,
  Eye,
  LayoutDashboard,
  Loader2,
  Menu,
  Newspaper,
  Plus,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { NewsArticle } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllArticlesAdmin,
  useCreateArticle,
  useDeleteArticle,
  useIsAdmin,
  useToggleBreaking,
  useTogglePublished,
  useUpdateArticle,
} from "../hooks/useQueries";

const CATEGORIES = ["রাজনীতি", "খেলাধুলা", "বিনোদন", "আন্তর্জাতিক", "প্রযুক্তি", "ব্যবসা"];

type AdminView = "dashboard" | "news" | "create" | "edit";

const emptyForm = (): Partial<NewsArticle> => ({
  title: "",
  content: "",
  summary: "",
  category: "রাজনীতি",
  author: "",
  imageUrl: "",
  isBreaking: false,
  isPublished: true,
});

// ─── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({
  onLogin,
  isLoggingIn,
}: {
  onLogin: () => void;
  isLoggingIn: boolean;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "#f0f0f1" }}
      data-ocid="admin.page"
    >
      <div className="bg-white rounded-sm shadow-md w-full max-w-sm p-8 text-center">
        <div className="text-4xl mb-4">🔐</div>
        <h1
          className="text-xl font-semibold mb-1 bengali-serif"
          style={{ color: "#1d2327" }}
        >
          বাংলা নিউজ পোর্টাল
        </h1>
        <p className="text-sm mb-6 bengali-sans" style={{ color: "#646970" }}>
          অ্যাডমিন প্যানেলে প্রবেশ করতে লগইন করুন
        </p>
        <Button
          onClick={onLogin}
          disabled={isLoggingIn}
          className="w-full bengali-sans text-white"
          style={{ backgroundColor: "#2271b1" }}
          data-ocid="admin.login_button"
        >
          {isLoggingIn ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : null}
          {isLoggingIn ? "লগইন হচ্ছে..." : "লগইন করুন"}
        </Button>
      </div>
    </div>
  );
}

// ─── Sidebar Nav Item ──────────────────────────────────────────────────────────
function NavItem({
  icon: Icon,
  label,
  active,
  onClick,
  ocid,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick: () => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm bengali-sans transition-colors"
      style={{
        color: active ? "#fff" : "#a7aaad",
        backgroundColor: active ? "#2271b1" : "transparent",
      }}
      onMouseEnter={(e) => {
        if (!active) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "#2c3338";
          (e.currentTarget as HTMLButtonElement).style.color = "#fff";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "transparent";
          (e.currentTarget as HTMLButtonElement).style.color = "#a7aaad";
        }
      }}
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      <span>{label}</span>
    </button>
  );
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────
function DashboardView({
  articles,
  onGoToNews,
  onGoToCreate,
}: {
  articles: NewsArticle[];
  onGoToNews: () => void;
  onGoToCreate: () => void;
}) {
  const total = articles.length;
  const published = articles.filter((a) => a.isPublished).length;
  const breaking = articles.filter((a) => a.isBreaking).length;

  return (
    <div className="p-6 max-w-4xl">
      <h2
        className="text-xl font-semibold mb-1 bengali-serif"
        style={{ color: "#1d2327" }}
      >
        ড্যাশবোর্ড
      </h2>
      <p className="text-sm mb-6 bengali-sans" style={{ color: "#646970" }}>
        বাংলা নিউজ পোর্টালের সার-সংক্ষেপ
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          label="মোট আর্টিকেল"
          value={total}
          color="#2271b1"
          icon={<Newspaper className="h-6 w-6" />}
          onClick={onGoToNews}
        />
        <StatCard
          label="প্রকাশিত"
          value={published}
          color="#00a32a"
          icon={<Eye className="h-6 w-6" />}
          onClick={onGoToNews}
        />
        <StatCard
          label="ব্রেকিং নিউজ"
          value={breaking}
          color="#d63638"
          icon={<Zap className="h-6 w-6" />}
          onClick={onGoToNews}
        />
      </div>

      <div className="bg-white border border-gray-200 rounded p-5">
        <h3
          className="font-semibold mb-3 bengali-serif"
          style={{ color: "#1d2327" }}
        >
          দ্রুত অ্যাকশন
        </h3>
        <div className="flex gap-3">
          <Button
            onClick={onGoToCreate}
            className="bengali-sans text-white text-sm"
            style={{ backgroundColor: "#2271b1" }}
            data-ocid="admin.primary_button"
          >
            <Plus className="h-4 w-4 mr-1" />
            নতুন নিউজ
          </Button>
          <Button
            onClick={onGoToNews}
            variant="outline"
            className="bengali-sans text-sm"
            data-ocid="admin.secondary_button"
          >
            সব নিউজ দেখুন
          </Button>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
  icon,
  onClick,
}: {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-gray-200 rounded p-5 text-left hover:shadow-md transition-shadow w-full"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm bengali-sans" style={{ color: "#646970" }}>
          {label}
        </span>
        <span style={{ color }}>{icon}</span>
      </div>
      <p className="text-3xl font-bold" style={{ color: "#1d2327" }}>
        {value}
      </p>
    </button>
  );
}

// ─── News Table ───────────────────────────────────────────────────────────────
function NewsTableView({
  articles,
  isLoading,
  onEdit,
  onDelete,
  onToggleBreaking,
  onTogglePublished,
  onGoToCreate,
}: {
  articles: NewsArticle[];
  isLoading: boolean;
  onEdit: (article: NewsArticle) => void;
  onDelete: (id: string) => void;
  onToggleBreaking: (id: string) => void;
  onTogglePublished: (id: string) => void;
  onGoToCreate: () => void;
}) {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            className="text-xl font-semibold bengali-serif"
            style={{ color: "#1d2327" }}
          >
            সব নিউজ
          </h2>
          <p className="text-sm bengali-sans" style={{ color: "#646970" }}>
            সকল প্রকাশিত এবং ড্রাফট নিউজ
          </p>
        </div>
        <Button
          onClick={onGoToCreate}
          className="bengali-sans text-white text-sm"
          style={{ backgroundColor: "#2271b1" }}
          data-ocid="admin.primary_button"
        >
          <Plus className="h-4 w-4 mr-1" />
          নতুন যোগ করুন
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-2" data-ocid="admin.loading_state">
          {[1, 2, 3, 4, 5].map((n) => (
            <Skeleton key={n} className="h-12 w-full" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div
          className="bg-white border border-gray-200 rounded text-center py-16 bengali-sans"
          style={{ color: "#646970" }}
          data-ocid="admin.empty_state"
        >
          কোনো নিউজ নেই। নতুন নিউজ তৈরি করুন।
        </div>
      ) : (
        <div
          className="bg-white border border-gray-200 rounded overflow-hidden"
          data-ocid="admin.table"
        >
          <table className="w-full text-sm bengali-sans">
            <thead>
              <tr
                style={{
                  backgroundColor: "#f0f0f1",
                  borderBottom: "1px solid #c3c4c7",
                }}
              >
                <th
                  className="px-4 py-3 text-left font-semibold"
                  style={{ color: "#1d2327" }}
                >
                  শিরোনাম
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold hidden md:table-cell"
                  style={{ color: "#1d2327" }}
                >
                  বিভাগ
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold hidden lg:table-cell"
                  style={{ color: "#1d2327" }}
                >
                  লেখক
                </th>
                <th
                  className="px-4 py-3 text-center font-semibold"
                  style={{ color: "#1d2327" }}
                >
                  ব্রেকিং
                </th>
                <th
                  className="px-4 py-3 text-center font-semibold"
                  style={{ color: "#1d2327" }}
                >
                  প্রকাশিত
                </th>
                <th
                  className="px-4 py-3 text-center font-semibold"
                  style={{ color: "#1d2327" }}
                >
                  ক্রিয়া
                </th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article, i) => (
                <tr
                  key={article.id}
                  style={{
                    backgroundColor: i % 2 === 0 ? "#fff" : "#f6f7f7",
                    borderBottom: "1px solid #e0e0e0",
                  }}
                  className="hover:bg-blue-50 transition-colors"
                  data-ocid={`admin.row.${i + 1}`}
                >
                  <td className="px-4 py-3">
                    <p
                      className="font-medium line-clamp-1 bengali-serif"
                      style={{ color: "#2271b1" }}
                    >
                      {article.title}
                    </p>
                    <p
                      className="text-xs mt-0.5 hidden sm:block"
                      style={{ color: "#646970" }}
                    >
                      {article.summary?.slice(0, 60)}
                      {article.summary && article.summary.length > 60
                        ? "..."
                        : ""}
                    </p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <Badge
                      variant="secondary"
                      className="bengali-sans text-xs"
                      style={{ backgroundColor: "#e8f0fa", color: "#2271b1" }}
                    >
                      {article.category}
                    </Badge>
                  </td>
                  <td
                    className="px-4 py-3 hidden lg:table-cell text-xs"
                    style={{ color: "#646970" }}
                  >
                    {article.author}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => onToggleBreaking(article.id)}
                      className="inline-flex items-center justify-center w-7 h-7 rounded transition-colors"
                      style={{
                        backgroundColor: article.isBreaking
                          ? "#d63638"
                          : "#dcdcde",
                        color: article.isBreaking ? "#fff" : "#646970",
                      }}
                      title="ব্রেকিং টগল"
                      data-ocid={`admin.toggle.${i + 1}`}
                    >
                      <Zap className="h-3.5 w-3.5" />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => onTogglePublished(article.id)}
                      className="inline-flex items-center justify-center w-7 h-7 rounded transition-colors"
                      style={{
                        backgroundColor: article.isPublished
                          ? "#00a32a"
                          : "#dcdcde",
                        color: article.isPublished ? "#fff" : "#646970",
                      }}
                      title="প্রকাশিত টগল"
                      data-ocid={`admin.toggle.${i + 1}`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(article)}
                        className="px-2.5 py-1 rounded text-xs bengali-sans font-medium transition-colors"
                        style={{ backgroundColor: "#e8f0fa", color: "#2271b1" }}
                        onMouseEnter={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.backgroundColor = "#2271b1";
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#fff";
                        }}
                        onMouseLeave={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.backgroundColor = "#e8f0fa";
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#2271b1";
                        }}
                        data-ocid={`admin.edit_button.${i + 1}`}
                      >
                        সম্পাদনা
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(article.id)}
                        className="px-2.5 py-1 rounded text-xs bengali-sans font-medium transition-colors"
                        style={{ backgroundColor: "#fce8e8", color: "#d63638" }}
                        onMouseEnter={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.backgroundColor = "#d63638";
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#fff";
                        }}
                        onMouseLeave={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.backgroundColor = "#fce8e8";
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#d63638";
                        }}
                        data-ocid={`admin.delete_button.${i + 1}`}
                      >
                        মুছুন
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Article Form ─────────────────────────────────────────────────────────────
function ArticleFormView({
  form,
  editingId,
  isPending,
  onChange,
  onSubmit,
  onCancel,
}: {
  form: Partial<NewsArticle>;
  editingId: string | null;
  isPending: boolean;
  onChange: (updates: Partial<NewsArticle>) => void;
  onSubmit: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            className="text-xl font-semibold bengali-serif"
            style={{ color: "#1d2327" }}
          >
            {editingId ? "নিউজ সম্পাদনা" : "নতুন নিউজ যোগ করুন"}
          </h2>
          <p className="text-sm bengali-sans" style={{ color: "#646970" }}>
            {editingId ? "বিদ্যমান নিউজ আপডেট করুন" : "নতুন নিউজ আর্টিকেল তৈরি করুন"}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm bengali-sans"
          style={{ color: "#646970" }}
          data-ocid="admin.cancel_button"
        >
          ← ফিরে যান
        </button>
      </div>

      <div className="flex gap-5 items-start">
        {/* Main content */}
        <div className="flex-1 min-w-0 space-y-4">
          <div>
            <Input
              value={form.title || ""}
              onChange={(e) => onChange({ title: e.target.value })}
              placeholder="শিরোনাম লিখুন (প্রয়োজনীয়)"
              className="bengali-serif text-lg font-semibold border-gray-300 focus:border-blue-500"
              style={{ height: "48px", fontSize: "1.1rem" }}
              data-ocid="admin.input"
            />
          </div>

          <div>
            <Label
              className="bengali-sans text-xs font-semibold uppercase mb-1.5 block"
              style={{ color: "#646970" }}
            >
              সারসংক্ষেপ
            </Label>
            <Textarea
              value={form.summary || ""}
              onChange={(e) => onChange({ summary: e.target.value })}
              placeholder="সংক্ষিপ্ত বিবরণ (প্রয়োজনীয়)"
              rows={2}
              className="bengali-sans border-gray-300"
              data-ocid="admin.textarea"
            />
          </div>

          <div>
            <Label
              className="bengali-sans text-xs font-semibold uppercase mb-1.5 block"
              style={{ color: "#646970" }}
            >
              বিস্তারিত বিবরণ
            </Label>
            <Textarea
              value={form.content || ""}
              onChange={(e) => onChange({ content: e.target.value })}
              placeholder="নিউজের সম্পূর্ণ বিবরণ লিখুন (প্রয়োজনীয়)"
              rows={12}
              className="bengali-sans border-gray-300"
              data-ocid="admin.textarea"
            />
          </div>
        </div>

        {/* Right sidebar panel */}
        <div className="w-64 flex-shrink-0 space-y-4">
          {/* Publish box */}
          <div className="bg-white border border-gray-200 rounded">
            <div
              className="px-4 py-2.5 border-b border-gray-200"
              style={{ backgroundColor: "#f0f0f1" }}
            >
              <h3
                className="font-semibold text-sm bengali-sans"
                style={{ color: "#1d2327" }}
              >
                প্রকাশনা
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Label
                  className="bengali-sans text-sm"
                  style={{ color: "#1d2327" }}
                >
                  প্রকাশিত
                </Label>
                <Switch
                  checked={form.isPublished ?? true}
                  onCheckedChange={(v) => onChange({ isPublished: v })}
                  data-ocid="admin.switch"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label
                  className="bengali-sans text-sm"
                  style={{ color: "#1d2327" }}
                >
                  ব্রেকিং নিউজ
                </Label>
                <Switch
                  checked={form.isBreaking ?? false}
                  onCheckedChange={(v) => onChange({ isBreaking: v })}
                  data-ocid="admin.switch"
                />
              </div>
              <div className="pt-2 border-t border-gray-200">
                <Button
                  onClick={onSubmit}
                  disabled={isPending}
                  className="w-full bengali-sans text-white font-semibold"
                  style={{ backgroundColor: "#2271b1" }}
                  data-ocid="admin.submit_button"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  {editingId ? "আপডেট করুন" : "প্রকাশ করুন"}
                </Button>
              </div>
            </div>
          </div>

          {/* Category box */}
          <div className="bg-white border border-gray-200 rounded">
            <div
              className="px-4 py-2.5 border-b border-gray-200"
              style={{ backgroundColor: "#f0f0f1" }}
            >
              <h3
                className="font-semibold text-sm bengali-sans"
                style={{ color: "#1d2327" }}
              >
                বিভাগ
              </h3>
            </div>
            <div className="p-4">
              <Select
                value={form.category || "রাজনীতি"}
                onValueChange={(v) => onChange({ category: v })}
              >
                <SelectTrigger
                  className="bengali-sans border-gray-300"
                  data-ocid="admin.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c} className="bengali-sans">
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Author box */}
          <div className="bg-white border border-gray-200 rounded">
            <div
              className="px-4 py-2.5 border-b border-gray-200"
              style={{ backgroundColor: "#f0f0f1" }}
            >
              <h3
                className="font-semibold text-sm bengali-sans"
                style={{ color: "#1d2327" }}
              >
                লেখক
              </h3>
            </div>
            <div className="p-4">
              <Input
                value={form.author || ""}
                onChange={(e) => onChange({ author: e.target.value })}
                placeholder="লেখকের নাম"
                className="bengali-sans border-gray-300"
                data-ocid="admin.input"
              />
            </div>
          </div>

          {/* Image box */}
          <div className="bg-white border border-gray-200 rounded">
            <div
              className="px-4 py-2.5 border-b border-gray-200"
              style={{ backgroundColor: "#f0f0f1" }}
            >
              <h3
                className="font-semibold text-sm bengali-sans"
                style={{ color: "#1d2327" }}
              >
                ছবির URL
              </h3>
            </div>
            <div className="p-4">
              <Input
                value={form.imageUrl || ""}
                onChange={(e) => onChange({ imageUrl: e.target.value })}
                placeholder="https://..."
                className="bengali-sans border-gray-300 text-xs"
                data-ocid="admin.input"
              />
              {form.imageUrl ? (
                <img
                  src={form.imageUrl}
                  alt="preview"
                  className="mt-2 w-full rounded object-cover"
                  style={{ height: "120px" }}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main AdminPage ───────────────────────────────────────────────────────────
export default function AdminPage() {
  const { login, loginStatus, identity, clear } = useInternetIdentity();
  const qc = useQueryClient();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: articles = [], isLoading: articlesLoading } =
    useAllArticlesAdmin();

  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();
  const deleteArticle = useDeleteArticle();
  const toggleBreaking = useToggleBreaking();
  const togglePublished = useTogglePublished();

  const [form, setForm] = useState<Partial<NewsArticle>>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<AdminView>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      qc.clear();
    } else {
      try {
        await login();
      } catch (e: any) {
        if (e?.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const openCreate = () => {
    setForm(emptyForm());
    setEditingId(null);
    setActiveView("create");
  };

  const openEdit = (article: NewsArticle) => {
    setForm({ ...article });
    setEditingId(article.id);
    setActiveView("edit");
  };

  const handleSubmit = async () => {
    if (!form.title || !form.content || !form.summary || !form.author) {
      toast.error("সব প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    const article: NewsArticle = {
      id: editingId || `article-${Date.now()}`,
      title: form.title,
      content: form.content,
      summary: form.summary,
      category: form.category || "রাজনীতি",
      author: form.author,
      imageUrl: form.imageUrl || "",
      isBreaking: form.isBreaking ?? false,
      isPublished: form.isPublished ?? true,
      createdAt: editingId
        ? (articles.find((a) => a.id === editingId)?.createdAt ?? now)
        : now,
      updatedAt: now,
    };
    try {
      if (editingId) {
        await updateArticle.mutateAsync({ id: editingId, article });
        toast.success("নিউজ আপডেট হয়েছে");
      } else {
        await createArticle.mutateAsync(article);
        toast.success("নিউজ প্রকাশিত হয়েছে");
      }
      setActiveView("news");
      setForm(emptyForm());
      setEditingId(null);
    } catch {
      toast.error("একটি ত্রুটি ঘটেছে");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteArticle.mutateAsync(id);
      toast.success("নিউজ মুছে ফেলা হয়েছে");
      setDeleteConfirmId(null);
    } catch {
      toast.error("মুছে ফেলা সম্ভব হয়নি");
    }
  };

  // Not authenticated
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleAuth} isLoggingIn={isLoggingIn} />;
  }

  // Loading admin check
  if (adminLoading) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: "#f0f0f1" }}
        data-ocid="admin.loading_state"
      >
        <Loader2
          className="h-8 w-8 animate-spin"
          style={{ color: "#2271b1" }}
        />
      </div>
    );
  }

  // Not admin
  if (!isAdmin) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: "#f0f0f1" }}
        data-ocid="admin.error_state"
      >
        <div className="text-center">
          <div className="text-5xl mb-4">🚫</div>
          <h1
            className="text-xl font-semibold bengali-serif"
            style={{ color: "#1d2327" }}
          >
            অনুমতি নেই
          </h1>
          <p className="text-sm mt-2 bengali-sans" style={{ color: "#646970" }}>
            আপনার অ্যাডমিন অ্যাক্সেস নেই।
          </p>
          <Button
            onClick={handleAuth}
            variant="outline"
            className="mt-4 bengali-sans"
          >
            লগআউট
          </Button>
        </div>
      </div>
    );
  }

  const principalStr = identity?.getPrincipal().toString() ?? "";
  const shortPrincipal = principalStr
    ? `${principalStr.slice(0, 5)}...${principalStr.slice(-3)}`
    : "Admin";

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ backgroundColor: "#f0f0f1" }}
      data-ocid="admin.page"
    >
      {/* Top Admin Bar */}
      <header
        className="flex items-center justify-between px-4 flex-shrink-0"
        style={{
          height: "46px",
          backgroundColor: "#1d2327",
          borderBottom: "1px solid #3c434a",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="p-1.5 rounded transition-colors"
            style={{ color: "#a7aaad" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#a7aaad";
            }}
            data-ocid="admin.toggle"
          >
            {sidebarOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
          <span
            className="text-sm font-semibold bengali-sans"
            style={{ color: "#a7aaad" }}
          >
            বাংলা নিউজ পোর্টাল
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span
            className="text-xs bengali-sans hidden sm:block"
            style={{ color: "#a7aaad" }}
          >
            {shortPrincipal}
          </span>
          <button
            type="button"
            onClick={handleAuth}
            className="text-xs px-3 py-1 rounded bengali-sans transition-colors"
            style={{
              backgroundColor: "#2c3338",
              color: "#a7aaad",
              border: "1px solid #3c434a",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#a7aaad";
            }}
            data-ocid="admin.secondary_button"
          >
            লগআউট
          </button>
        </div>
      </header>

      {/* Body: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside
            className="flex flex-col flex-shrink-0 overflow-y-auto"
            style={{ width: "160px", backgroundColor: "#1d2327" }}
          >
            {/* Logo area */}
            <div
              className="px-3 py-4 border-b"
              style={{ borderColor: "#3c434a" }}
            >
              <p
                className="text-xs font-bold bengali-sans"
                style={{ color: "#a7aaad" }}
              >
                📰 নিউজ পোর্টাল
              </p>
            </div>

            {/* Nav */}
            <nav className="py-2 flex-1">
              <NavItem
                icon={LayoutDashboard}
                label="ড্যাশবোর্ড"
                active={activeView === "dashboard"}
                onClick={() => setActiveView("dashboard")}
                ocid="admin.link"
              />
              <NavItem
                icon={Newspaper}
                label="সব নিউজ"
                active={activeView === "news"}
                onClick={() => setActiveView("news")}
                ocid="admin.link"
              />
              <NavItem
                icon={Plus}
                label="নতুন নিউজ"
                active={activeView === "create"}
                onClick={openCreate}
                ocid="admin.link"
              />
              <NavItem
                icon={BarChart2}
                label="পরিসংখ্যান"
                active={false}
                onClick={() => setActiveView("dashboard")}
                ocid="admin.link"
              />
            </nav>

            {/* User info */}
            <div
              className="px-3 py-3 border-t"
              style={{ borderColor: "#3c434a" }}
            >
              <p className="text-xs bengali-sans" style={{ color: "#a7aaad" }}>
                লগইন করা আছেন
              </p>
              <p
                className="text-xs font-medium mt-0.5"
                style={{ color: "#fff" }}
              >
                {shortPrincipal}
              </p>
            </div>
          </aside>
        )}

        {/* Main content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ backgroundColor: "#f0f0f1" }}
        >
          {activeView === "dashboard" && !articlesLoading && (
            <DashboardView
              articles={articles}
              onGoToNews={() => setActiveView("news")}
              onGoToCreate={openCreate}
            />
          )}
          {activeView === "dashboard" && articlesLoading && (
            <div className="p-6" data-ocid="admin.loading_state">
              <Skeleton className="h-6 w-48 mb-6" />
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((n) => (
                  <Skeleton key={n} className="h-28" />
                ))}
              </div>
            </div>
          )}
          {activeView === "news" && (
            <NewsTableView
              articles={articles}
              isLoading={articlesLoading}
              onEdit={openEdit}
              onDelete={(id) => setDeleteConfirmId(id)}
              onToggleBreaking={(id) => toggleBreaking.mutate(id)}
              onTogglePublished={(id) => togglePublished.mutate(id)}
              onGoToCreate={openCreate}
            />
          )}
          {(activeView === "create" || activeView === "edit") && (
            <ArticleFormView
              form={form}
              editingId={editingId}
              isPending={createArticle.isPending || updateArticle.isPending}
              onChange={(updates) => setForm((p) => ({ ...p, ...updates }))}
              onSubmit={handleSubmit}
              onCancel={() => setActiveView(editingId ? "news" : "dashboard")}
            />
          )}
        </main>
      </div>

      {/* Delete Confirm Dialog */}
      <Dialog
        open={!!deleteConfirmId}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="admin.dialog">
          <DialogHeader>
            <DialogTitle className="bengali-serif">নিউজ মুছে ফেলুন?</DialogTitle>
          </DialogHeader>
          <p className="bengali-sans text-sm" style={{ color: "#646970" }}>
            এই নিউজটি স্থায়ীভাবে মুছে ফেলা হবে। এই ক্রিয়া পূর্বাবস্থায় ফেরানো যাবে না।
          </p>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
              className="bengali-sans"
              data-ocid="admin.cancel_button"
            >
              বাতিল
            </Button>
            <Button
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
              disabled={deleteArticle.isPending}
              variant="destructive"
              className="bengali-sans"
              data-ocid="admin.delete_button"
            >
              {deleteArticle.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              মুছুন
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
