import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider } from "./app-context";
import Footer from "./components/Footer";
import MobileTabBar from "./components/MobileTabBar";
import Nav from "./components/Nav";
import { AdminShell } from "./components/dash/admin-shell";
import { AccountShell } from "./components/dash/account-shell";
import { RequireAuth } from "./dash/auth";
import { accountMenu, adminMenu } from "./dash/menus";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ArticlePage from "./pages/ArticlePage";
import ArticlesPage from "./pages/ArticlesPage";
import ContactPage from "./pages/ContactPage";
import { Login, RegisterPage, ForgotPage } from "./pages/auth/AuthPages";
import { AdminAnalytics, AdminActivity, AdminStrategies, AdminMedia, AdminNotifications, AdminSecurityPage } from "./pages/admin/ops2";
import ProjectDetail from "./pages/ProjectDetail";
import ProjectsPage from "./pages/ProjectsPage";
import ServicesPage from "./pages/ServicesPage";
import TradingDetail from "./pages/TradingDetail";
import TradingPage from "./pages/TradingPage";
import {
  AccountDownloads,
  AccountLicenses,
  AccountOrders,
  AccountOverview,
  AccountProducts,
  AccountProfile,
  AccountSecurity,
  AccountSupport,
} from "./pages/account/pages";
import { AdminDashboard, AdminOrders, AdminPayments, AdminUsers } from "./pages/admin/core";
import { AdminLicenses, AdminProducts } from "./pages/admin/catalog";
import { AdminArticles, AdminProjects, AdminSEO, AdminServices } from "./pages/admin/content";
import { AdminRequests, AdminRoles, AdminSettings, AdminSupport } from "./pages/admin/ops";
import AdminPageContent from "./pages/admin/PageContent";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const reduce = useReducedMotion();

  const routes = (
    <Routes location={location}>
      {/* public site */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
      <Route path="/trading" element={<TradingPage />} />
      <Route path="/trading/:slug" element={<TradingDetail />} />
      <Route path="/articles" element={<ArticlesPage />} />
      <Route path="/articles/:slug" element={<ArticlePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPage />} />

      {/* user dashboard — customer workspace shell */}
      <Route path="/account" element={<AccountShell tabs={accountMenu} />}>
        <Route index element={<RequireAuth perm="account.self"><AccountOverview /></RequireAuth>} />
        <Route path="orders" element={<RequireAuth perm="account.self"><AccountOrders /></RequireAuth>} />
        <Route path="products" element={<RequireAuth perm="account.self"><AccountProducts /></RequireAuth>} />
        <Route path="licenses" element={<RequireAuth perm="account.self"><AccountLicenses /></RequireAuth>} />
        <Route path="downloads" element={<RequireAuth perm="account.self"><AccountDownloads /></RequireAuth>} />
        <Route path="support" element={<RequireAuth perm="account.self"><AccountSupport /></RequireAuth>} />
        <Route path="profile" element={<RequireAuth perm="account.self"><AccountProfile /></RequireAuth>} />
        <Route path="security" element={<RequireAuth perm="account.self"><AccountSecurity /></RequireAuth>} />
      </Route>

      {/* admin dashboard — developer control center shell */}
      <Route path="/admin" element={<AdminShell groups={adminMenu} />}>
        <Route index element={<RequireAuth perm="dashboard.admin.view"><AdminDashboard /></RequireAuth>} />
        <Route path="analytics" element={<RequireAuth perm="dashboard.admin.view"><AdminAnalytics /></RequireAuth>} />
        <Route path="activity" element={<RequireAuth perm="dashboard.admin.view"><AdminActivity /></RequireAuth>} />
        <Route path="users" element={<RequireAuth perm="users.manage"><AdminUsers /></RequireAuth>} />
        <Route path="orders" element={<RequireAuth perm="orders.manage"><AdminOrders /></RequireAuth>} />
        <Route path="products" element={<RequireAuth perm="products.manage"><AdminProducts /></RequireAuth>} />
        <Route path="strategies" element={<RequireAuth perm="products.manage"><AdminStrategies /></RequireAuth>} />
        <Route path="licenses" element={<RequireAuth perm="licenses.manage"><AdminLicenses /></RequireAuth>} />
        <Route path="payments" element={<RequireAuth perm="payments.view"><AdminPayments /></RequireAuth>} />
        <Route path="pages" element={<RequireAuth perm="articles.manage"><AdminPageContent /></RequireAuth>} />
        <Route path="articles" element={<RequireAuth perm="articles.manage"><AdminArticles /></RequireAuth>} />
        <Route path="projects" element={<RequireAuth perm="projects.manage"><AdminProjects /></RequireAuth>} />
        <Route path="services" element={<RequireAuth perm="services.manage"><AdminServices /></RequireAuth>} />
        <Route path="media" element={<RequireAuth perm="articles.manage"><AdminMedia /></RequireAuth>} />
        <Route path="requests" element={<RequireAuth perm="requests.manage"><AdminRequests /></RequireAuth>} />
        <Route path="support" element={<RequireAuth perm="support.manage"><AdminSupport /></RequireAuth>} />
        <Route path="notifications" element={<RequireAuth perm="dashboard.admin.view"><AdminNotifications /></RequireAuth>} />
        <Route path="roles" element={<RequireAuth perm="roles.manage"><AdminRoles /></RequireAuth>} />
        <Route path="security" element={<RequireAuth perm="settings.manage"><AdminSecurityPage /></RequireAuth>} />
        <Route path="seo" element={<RequireAuth perm="seo.manage"><AdminSEO /></RequireAuth>} />
        <Route path="settings" element={<RequireAuth perm="settings.manage"><AdminSettings /></RequireAuth>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  if (reduce) return routes;

  return (
    <AnimatePresence mode="sync" initial={false}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {routes}
      </motion.main>
    </AnimatePresence>
  );
}

function ChromeDecider() {
  const location = useLocation();
  const isPanel =
    location.pathname.startsWith("/account") ||
    location.pathname.startsWith("/admin") ||
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password";
  return (
    <>
      <div className="grain" aria-hidden />
      <ScrollToTop />
      {!isPanel && <Nav />}
      <div className={isPanel ? undefined : "relative z-10"}>
        <AnimatedRoutes />
      </div>
      {!isPanel && <Footer />}
      {/* Clearance so the floating bottom tab bar never covers footer content. */}
      {!isPanel && <div className="h-[84px] lg:hidden" aria-hidden />}
      {!isPanel && <MobileTabBar />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ChromeDecider />
      </BrowserRouter>
    </AppProvider>
  );
}
