import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import BreakingTicker from "./components/BreakingTicker";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { CategoryProvider, useCategory } from "./context/CategoryContext";
import AdminPage from "./pages/AdminPage";
import HomePage from "./pages/HomePage";
import NewsDetailPage from "./pages/NewsDetailPage";

const queryClient = new QueryClient();

function SiteLayout() {
  const { activeCategory, setActiveCategory } = useCategory();
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <BreakingTicker />
      <Header
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <Toaster richColors />
    </div>
  );
}

function AdminLayout() {
  return (
    <>
      <AdminPage />
      <Toaster richColors />
    </>
  );
}

function HomePageWrapper() {
  const { activeCategory } = useCategory();
  return <HomePage activeCategory={activeCategory} />;
}

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Pathless layout route for main site
const siteLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "_siteLayout",
  component: SiteLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => siteLayoutRoute,
  path: "/",
  component: HomePageWrapper,
});

const newsDetailRoute = createRoute({
  getParentRoute: () => siteLayoutRoute,
  path: "/news/$id",
  component: NewsDetailPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminLayout,
});

const routeTree = rootRoute.addChildren([
  siteLayoutRoute.addChildren([indexRoute, newsDetailRoute]),
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CategoryProvider>
        <RouterProvider router={router} />
      </CategoryProvider>
    </QueryClientProvider>
  );
}
