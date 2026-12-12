/**
 * Demo authentication context.
 *
 * DEVELOPMENT-ONLY: in production this is replaced by a real auth flow
 * (httpOnly session cookie / token from the backend) and every private
 * route's data is authorized server-side. The demo persona choice is kept in
 * sessionStorage only (tab-scoped, non-sensitive) — never LocalStorage.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { can, type Permission, type Role } from "./roles";
import { ShieldAlert } from "lucide-react";
import { useApp } from "@/app-context";
import { Link } from "react-router-dom";

export interface DemoSession {
  user: string;
  role: Role;
}

interface DashAuth {
  session: DemoSession | null;
  signIn: (role: Role) => void;
  signOut: () => void;
  allowed: (perm: Permission) => boolean;
}

const Ctx = createContext<DashAuth | null>(null);
const KEY = "aa-demo-session";

function read(): DemoSession | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function DashAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<DemoSession | null>(read);

  const value = useMemo<DashAuth>(
    () => ({
      session,
      signIn: (role) => {
        const s: DemoSession = {
          user: role === "customer" ? "کاربر مهمان (دمو)" : role === "super_admin" ? "مدیر ارشد (دمو)" : "مدیر (دمو)",
          role,
        };
        setSession(s);
        try {
          sessionStorage.setItem(KEY, JSON.stringify(s));
        } catch {
          /* noop */
        }
      },
      signOut: () => {
        setSession(null);
        try {
          sessionStorage.removeItem(KEY);
        } catch {
          /* noop */
        }
      },
      allowed: (perm) => !!session && can(session.role, perm),
    }),
    [session],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDashAuth(): DashAuth {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDashAuth must be used within DashAuthProvider");
  return ctx;
}

export function RequireAuth({
  perm,
  adminArea = false,
  children,
}: {
  perm?: Permission;
  adminArea?: boolean;
  children: ReactNode;
}) {
  const { session, allowed } = useDashAuth();
  const location = useLocation();
  const { isFa } = useApp();

  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  if ((perm && !allowed(perm)) || (adminArea && !allowed("dashboard.admin.view"))) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6 pt-28">
        <div className="max-w-md rounded-3xl border border-line bg-card p-10 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
            <ShieldAlert size={22} />
          </span>
          <h1 className="mt-5 text-xl font-black text-ink">{isFa ? "دسترسی مجاز نیست" : "Access denied"}</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-mute">
            {isFa
              ? "نقش فعلی شما مجوز لازم برای این بخش را ندارد. در نسخه نهایی، این کنترل در سمت سرور نیز اعمال می‌شود."
              : "Your current role lacks permission for this area. In production this is enforced server-side as well."}
          </p>
          <Link to="/" className="link-line mt-6 inline-block text-[13px] font-bold text-acc">
            {isFa ? "بازگشت به سایت" : "Back to site"}
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
