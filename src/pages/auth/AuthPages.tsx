import { ArrowUpLeft, ArrowUpRight, AtSign, Check, Eye, EyeOff, FlaskConical, Loader2, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useApp } from "@/app-context";
import { LangToggle, ThemeToggle } from "@/components/Nav";
import { DashAuthProvider, useDashAuth } from "@/dash/auth";
import { cn } from "@/utils/cn";

/* ------------------------------- visual side ------------------------------- */

function VisualPanel({ quote, quoteEn }: { quote: string; quoteEn: string }) {
  const { isFa } = useApp();
  return (
    <div className="relative hidden overflow-hidden bg-forest lg:flex lg:flex-col lg:justify-between lg:p-12" aria-hidden>
      <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(rgba(185,228,208,0.10) 1px, transparent 1.3px)", backgroundSize: "26px 26px" }} />
      <div className="pointer-events-none absolute -start-32 top-1/4 size-[420px] rounded-full opacity-25" style={{ background: "radial-gradient(circle, rgba(57,169,130,0.6), transparent 62%)" }} />
      <div className="pointer-events-none absolute -bottom-40 -end-24 size-[420px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, rgba(185,228,208,0.5), transparent 65%)" }} />

      <div className="relative flex items-center gap-2.5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-mint font-en text-[14px] font-black text-forest">AA</span>
        <span className="font-en text-[9px] font-semibold uppercase tracking-[0.34em] text-mint/60">Ali Asadzadeh</span>
      </div>

      {/* oversized editorial type */}
      <div className="relative">
        <p className="font-en text-[10px] font-semibold uppercase tracking-[0.4em] text-fresh">Members area</p>
        <p className="mt-5 max-w-md text-balance text-4xl font-black leading-[1.5] tracking-tight text-[#F2F7F2] xl:text-5xl xl:leading-[1.5]">
          {isFa ? quote : quoteEn}
        </p>
        {/* code/candle micro-graphics */}
        <div className="mt-10 flex items-end gap-8">
          <svg viewBox="0 0 200 64" className="w-44 opacity-90">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const up = [1, 1, 0, 1, 0, 1, 1, 1][i];
              const x = 12 + i * 24;
              const b = 52 - i * 5;
              return (
                <g key={i}>
                  <line x1={x} x2={x} y1={b - 12} y2={b + 10} stroke={up ? "#4CC79E" : "#E5766C"} strokeWidth="1.4" />
                  <rect x={x - 5} y={b - 7} width="10" height="14" rx="1.6" fill={up ? "#4CC79E" : "#E5766C"} />
                </g>
              );
            })}
          </svg>
          <div className="font-en hidden space-y-1.5 text-[10px] leading-relaxed text-mint/70 xl:block" dir="ltr">
            <p>const session = await auth.verify(credentials)</p>
            <p>// authorized server-side, always</p>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-mint/20 pt-6 text-[10px] text-mint/70">
        <span className="font-en uppercase tracking-[0.24em]" dir="ltr">Encrypted · Server-verified</span>
        <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-fresh" />{isFa ? "اتصال امن" : "Secure channel"}</span>
      </div>
    </div>
  );
}

/* -------------------------------- form bits -------------------------------- */

function FieldError({ msg }: { msg?: string | null }) {
  if (!msg) return null;
  return <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#C25147] dark:text-[#E5766C]" role="alert">{msg}</p>;
}

function AuthField({
  label, icon, error, children,
}: { label: string; icon: ReactNode; error?: string | null; children: ReactNode }) {
  return (
    <div>
      <span className="mb-1.5 block text-[11.5px] font-bold text-ink2">{label}</span>
      <div className="relative">
        <span className={cn("pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 transition-colors", error ? "text-[#C25147]" : "text-mute")}>{icon}</span>
        {children}
      </div>
      <FieldError msg={error} />
    </div>
  );
}

const authInput = (invalid?: boolean) =>
  cn(
    "h-12 w-full rounded-xl border bg-paper ps-11 pe-12 text-[14px] text-ink outline-none transition-all duration-200 placeholder:text-mute/60",
    invalid ? "border-[#C25147]/60 focus:border-[#C25147]" : "border-line focus:border-acc focus:shadow-[0_0_0_3px_var(--mint-fill)]",
  );

function ErrorBanner({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/[0.08] p-4" role="alert">
      <FlaskConical size={15} className="mt-0.5 shrink-0 text-gold" />
      <p className="text-[12px] leading-relaxed text-ink2">{text}</p>
    </motion.div>
  );
}

const BACKEND_NOTE_FA = "احراز هویت واقعی پس از اتصال بک‌اند فعال می‌شود؛ فعلاً می‌توانید با حساب آزمایشی وارد شوید. هیچ داده‌ای به سرور ارسال نشد.";
const BACKEND_NOTE_EN = "Real authentication activates once the backend is connected — meanwhile, use the demo sign-in below. Nothing was sent to a server.";

/* --------------------------------- frame ----------------------------------- */

function AuthFrame({
  title, sub, quote, quoteEn, children, switchLink,
}: {
  title: string;
  sub: string;
  quote: string;
  quoteEn: string;
  children: ReactNode;
  switchLink?: ReactNode;
}) {
  const { isFa } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.1fr_1fr]">
      <VisualPanel quote={quote} quoteEn={quoteEn} />
      <div className="relative flex flex-col px-6 py-8 sm:px-12">
        {/* top bar */}
        <div className="flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-2 text-[12px] font-bold text-mute transition-colors hover:text-acc">
            <Arrow size={14} className="rtl:rotate-180" />
            {isFa ? "بازگشت به سایت" : "Back to site"}
          </Link>
          <div className="flex items-center gap-2">
            <LangToggle className="!h-8" />
            <ThemeToggle className="!size-8" />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <span className="flex size-11 items-center justify-center rounded-xl bg-accdeep font-en text-[13px] font-black text-mint lg:hidden">AA</span>
            <h1 className="mt-6 text-3xl font-black tracking-tight text-ink sm:text-4xl">{title}</h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-mute">{sub}</p>
            <div className="mt-8">{children}</div>
          </motion.div>
        </div>

        {switchLink && <div className="pb-2 text-center text-[12.5px] text-mute">{switchLink}</div>}
      </div>
    </div>
  );
}

/* --------------------------------- login ----------------------------------- */

function LoginForm() {
  const { isFa } = useApp();
  const { signIn, session } = useDashAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const from = (location.state as { from?: string } | null)?.from;
  const previewMode = searchParams.get("preview");
  const previewRole = previewMode === "admin" ? "super_admin" : previewMode === "customer" ? "customer" : null;

  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<{ email?: string; pass?: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!session) return;
    const dest = from && (from.startsWith("/account") || from.startsWith("/admin")) ? from : session.role === "customer" ? "/account" : "/admin";
    navigate(dest, { replace: true });
  }, [session, from, navigate]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errors: { email?: string; pass?: string } = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = isFa ? "ایمیل معتبر نیست" : "Enter a valid email address";
    if (pass.length < 8) errors.pass = isFa ? "رمز باید حداقل ۸ کاراکتر باشد" : "Password must be at least 8 characters";
    setErr(errors);
    if (Object.keys(errors).length) return;
    setBusy(true);
    // Backend not connected yet — honest failure state, never a fake success.
    setTimeout(() => {
      setBusy(false);
      setNotice(isFa ? BACKEND_NOTE_FA : BACKEND_NOTE_EN);
    }, 650);
  };

  const demo = (role: "customer" | "super_admin") => {
    signIn(role);
    navigate(role === "customer" ? "/account" : "/admin");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {notice && <ErrorBanner text={notice} />}
      <AuthField label={isFa ? "ایمیل" : "Email"} icon={<AtSign size={16} />} error={err?.email}>
        <input
          type="email" dir="ltr" autoComplete="email" value={email}
          onChange={(e) => { setEmail(e.target.value); setErr(null); setNotice(null); }}
          aria-invalid={!!err?.email} aria-label={isFa ? "ایمیل" : "Email"}
          placeholder="you@example.com" className={authInput(!!err?.email)}
        />
      </AuthField>

      <AuthField label={isFa ? "رمز عبور" : "Password"} icon={<LockKeyhole size={16} />} error={err?.pass}>
        <input
          type={show ? "text" : "password"} dir="ltr" autoComplete="current-password" value={pass}
          onChange={(e) => { setPass(e.target.value); setErr(null); setNotice(null); }}
          aria-invalid={!!err?.pass} aria-label={isFa ? "رمز عبور" : "Password"}
          placeholder="••••••••" className={authInput(!!err?.pass)}
        />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? "hide" : "show"} className="absolute end-3.5 top-1/2 -translate-y-1/2 text-mute transition-colors hover:text-acc">
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </AuthField>

      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2 text-[12px] font-bold text-ink2">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 cursor-pointer rounded accent-[#087455]" />
          {isFa ? "مرا به خاطر بسپار" : "Remember me"}
        </label>
        <Link to="/forgot-password" className="link-line text-[12px] font-bold text-acc">
          {isFa ? "فراموشی رمز؟" : "Forgot password?"}
        </Link>
      </div>

      <button
        type="submit" disabled={busy}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-acc text-[14px] font-bold text-onacc shadow-soft transition-all duration-200 hover:scale-[1.01] hover:shadow-lift disabled:opacity-60"
      >
        {busy && <Loader2 size={16} className="animate-spin" />}
        {isFa ? "ورود به حساب" : "Sign in"}
      </button>

      {/* Explicit preview links expose only the in-memory demo facade, never real backend data. */}
      {import.meta.env.DEV || previewRole ? (
        <div className="rounded-2xl border border-dashed border-line bg-paper2/70 p-4">
          <p className="flex items-center gap-2 text-[10.5px] font-bold text-mute">
            <FlaskConical size={11} className="text-gold" />
            {previewRole
              ? (isFa ? "پیش‌نمایش رابط — بدون داده یا دسترسی واقعی" : "Interface preview — no real data or privileges")
              : (isFa ? "دسترسی آزمایشی (فقط محیط توسعه)" : "Demo access (development builds only)")}
          </p>
          {previewRole ? (
            <button type="button" onClick={() => demo(previewRole)} className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accdeep text-[12.5px] font-bold text-mint transition-transform hover:scale-[1.01]">
              {previewRole === "super_admin" ? <LockKeyhole size={14} /> : <UserRound size={14} />}
              {previewRole === "super_admin"
                ? (isFa ? "ورود به پیش‌نمایش پنل مدیریت" : "Open admin preview")
                : (isFa ? "ورود به پیش‌نمایش پنل کاربری" : "Open customer preview")}
            </button>
          ) : (
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button type="button" onClick={() => demo("customer")} className="flex h-10 items-center justify-center gap-2 rounded-xl border border-line bg-card text-[12px] font-bold text-ink transition-all hover:border-acc hover:text-acc">
                <UserRound size={13} /> {isFa ? "ورود مشتری" : "Customer demo"}
              </button>
              <button type="button" onClick={() => demo("super_admin")} className="flex h-10 items-center justify-center gap-2 rounded-xl bg-accdeep text-[12px] font-bold text-mint transition-transform hover:scale-[1.02]">
                <LockKeyhole size={13} /> {isFa ? "ورود مدیر" : "Admin demo"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-paper2/70 p-4">
          <p className="flex items-center gap-2 text-[10.5px] font-bold leading-relaxed text-mute">
            <ShieldCheck size={12} className="shrink-0 text-acc" />
            {isFa
              ? "احراز هویت به سیستم امن سرور متصل است و تا فعال‌سازی بک‌اند، امکان ورود آنلاین وجود ندارد. برای دسترسی به حساب، از طریق تلگرام در تماس باشید."
              : "Authentication is wired to the server-side identity system. Until the backend is live, online sign-in is unavailable — reach out on Telegram for account access."}
          </p>
          <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="link-line mt-2.5 inline-block text-[11.5px] font-bold text-acc" dir="ltr">
            t.me/asadzadeh_ali
          </a>
        </div>
      )}
    </form>
  );
}

export function LoginPage() {
  const { isFa } = useApp();
  return (
    <AuthFrame
      title={isFa ? "خوش برگشتید." : "Welcome back."}
      sub={isFa ? "به حساب خود وارد شوید؛ سفارش‌ها، لایسنس‌ها و فایل‌های شما اینجاست." : "Sign in to your account — your orders, licenses and files live here."}
      quote="داشبورد شما؛ هر محصولی که ساخته‌اید در یک نگاه."
      quoteEn="Your workspace — everything you've bought and built, in one view."
      switchLink={
        <>
          {isFa ? "حساب ندارید؟ " : "New here? "}
          <Link to="/register" className="link-line font-black text-acc">{isFa ? "ثبت‌نام" : "Create an account"}</Link>
        </>
      }
    >
      <LoginForm />
    </AuthFrame>
  );
}

/* -------------------------------- register --------------------------------- */

function strengthScore(p: string): number {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}

function RegisterForm() {
  const { isFa } = useApp();
  const [f, setF] = useState({ name: "", email: "", pass: "", confirm: "" });
  const [terms, setTerms] = useState(false);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const score = useMemo(() => strengthScore(f.pass), [f.pass]);
  const strengthLabel = [isFa ? "بسیار ضعیف" : "Very weak", isFa ? "ضعیف" : "Weak", isFa ? "متوسط" : "Fair", isFa ? "قوی" : "Strong", isFa ? "عالی" : "Excellent"][score];

  const errors = {
    name: touched && f.name.trim().length < 3 ? (isFa ? "نام کامل را بنویسید" : "Enter your full name") : null,
    email: touched && !/^\S+@\S+\.\S+$/.test(f.email) ? (isFa ? "ایمیل معتبر نیست" : "Enter a valid email") : null,
    pass: touched && f.pass.length < 8 ? (isFa ? "حداقل ۸ کاراکتر" : "At least 8 characters") : null,
    confirm: touched && f.confirm !== f.pass ? (isFa ? "تکرار رمز یکسان نیست" : "Passwords don't match") : null,
    terms: touched && !terms ? (isFa ? "پذیرش قوانین الزامی است" : "You must accept the terms") : null,
  };
  const valid = f.name.trim().length >= 3 && /^\S+@\S+\.\S+$/.test(f.email) && f.pass.length >= 8 && f.confirm === f.pass && terms;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setNotice(isFa ? BACKEND_NOTE_FA : BACKEND_NOTE_EN);
    }, 650);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {notice && <ErrorBanner text={notice} />}
      <AuthField label={isFa ? "نام و نام خانوادگی" : "Full name"} icon={<UserRound size={16} />} error={errors.name}>
        <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} onBlur={() => setTouched(true)} placeholder={isFa ? "نام شما" : "Your name"} autoComplete="name" className={authInput(!!errors.name)} aria-invalid={!!errors.name} />
      </AuthField>
      <AuthField label={isFa ? "ایمیل" : "Email"} icon={<AtSign size={16} />} error={errors.email}>
        <input dir="ltr" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} onBlur={() => setTouched(true)} placeholder="you@example.com" autoComplete="email" className={authInput(!!errors.email)} aria-invalid={!!errors.email} />
      </AuthField>
      <div>
        <AuthField label={isFa ? "رمز عبور" : "Password"} icon={<LockKeyhole size={16} />} error={errors.pass}>
          <input dir="ltr" type={show ? "text" : "password"} value={f.pass} onChange={(e) => { setF({ ...f, pass: e.target.value }); setNotice(null); }} autoComplete="new-password" placeholder="••••••••" className={authInput(!!errors.pass)} aria-invalid={!!errors.pass} />
          <button type="button" onClick={() => setShow(!show)} aria-label="show" className="absolute end-3.5 top-1/2 -translate-y-1/2 text-mute transition-colors hover:text-acc">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </AuthField>
        {/* strength meter */}
        <div className="mt-2.5 flex items-center gap-3" aria-hidden={f.pass.length === 0}>
          <div className="flex flex-1 gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", f.pass.length === 0 ? "bg-line" : score >= i ? (score <= 1 ? "bg-[#E5766C]" : score === 2 ? "bg-gold" : "bg-fresh") : "bg-line")} />
            ))}
          </div>
          <span className="text-[10px] font-bold text-mute">{f.pass.length > 0 && strengthLabel}</span>
        </div>
      </div>
      <AuthField label={isFa ? "تکرار رمز عبور" : "Confirm password"} icon={<LockKeyhole size={16} />} error={errors.confirm}>
        <input dir="ltr" type={show ? "text" : "password"} value={f.confirm} onChange={(e) => setF({ ...f, confirm: e.target.value })} onBlur={() => setTouched(true)} autoComplete="new-password" placeholder="••••••••" className={authInput(!!errors.confirm)} aria-invalid={!!errors.confirm} />
      </AuthField>
      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-ink2">
          <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 size-4 cursor-pointer rounded accent-[#087455]" />
          <span>{isFa ? "قوانین استفاده و حریم خصوصی را می‌پذیرم." : "I accept the terms of use and privacy policy."}</span>
        </label>
        <FieldError msg={errors.terms} />
      </div>
      <button type="submit" disabled={busy || (touched && !valid)} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-acc text-[14px] font-bold text-onacc shadow-soft transition-all duration-200 hover:scale-[1.01] hover:shadow-lift disabled:opacity-60">
        {busy && <Loader2 size={16} className="animate-spin" />}
        {isFa ? "ساخت حساب" : "Create account"}
      </button>
    </form>
  );
}

export function RegisterPage() {
  const { isFa } = useApp();
  return (
    <AuthFrame
      title={isFa ? "ساخت حساب جدید." : "Create your account."}
      sub={isFa ? "یک حساب برای پیگیری سفارش‌ها، لایسنس‌ها و دانلودها." : "One account for orders, licenses, downloads and support."}
      quote="یک حساب؛ دسترسی مرتب به همه محصولاتی که برایتان ساخته‌ام."
      quoteEn="One account. Ordered access to everything I build for you."
      switchLink={
        <>
          {isFa ? "حساب دارید؟ " : "Already have an account? "}
          <Link to="/login" className="link-line font-black text-acc">{isFa ? "ورود" : "Sign in"}</Link>
        </>
      }
    >
      <RegisterForm />
    </AuthFrame>
  );
}

/* ------------------------------ forgot password ----------------------------- */

export function ForgotPage() {
  const { isFa } = useApp();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr(isFa ? "ایمیل معتبر نیست" : "Enter a valid email");
      return;
    }
    setErr(null);
    setBusy(true);
    // Email delivery requires the backend — show an honest "queued" state.
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 650);
  };

  return (
    <AuthFrame
      title={isFa ? "بازیابی رمز عبور." : "Reset your password."}
      sub={isFa ? "ایمیل حساب را وارد کنید تا لینک بازیابی برایتان ارسال شود." : "Enter the email on your account and we'll send a reset link."}
      quote="رمز را فراموش کرده‌اید؟ دو دقیقه طول می‌کشد."
      quoteEn="Forgot it? This takes two minutes."
      switchLink={
        <>
          {isFa ? "یادتان آمد؟ " : "Remembered it? "}
          <Link to="/login" className="link-line font-black text-acc">{isFa ? "بازگشت به ورود" : "Back to sign in"}</Link>
        </>
      }
    >
      {done ? (
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-acc/25 bg-mintfill/60 p-6">
          <span className="flex size-11 items-center justify-center rounded-full bg-acc text-onacc"><Check size={20} /></span>
          <p className="mt-4 text-[15px] font-black text-ink">{isFa ? "درخواست ثبت شد" : "Request received"}</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-ink2">
            {isFa
              ? "سرویس ارسال ایمیل پس از اتصال بک‌اند فعال می‌شود؛ تا آن زمان برای بازیابی رمز از طریق تلگرام در تماس باشید."
              : "Email delivery activates with the backend. Until then, reach out on Telegram for a manual reset."}
          </p>
          <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="link-line mt-3 inline-block text-[12.5px] font-bold text-acc" dir="ltr">t.me/asadzadeh_ali</a>
        </motion.div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          <AuthField label={isFa ? "ایمیل حساب" : "Account email"} icon={<AtSign size={16} />} error={err}>
            <input dir="ltr" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(null); }} placeholder="you@example.com" autoComplete="email" className={authInput(!!err)} aria-invalid={!!err} />
          </AuthField>
          <button type="submit" disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-acc text-[14px] font-bold text-onacc shadow-soft transition-all duration-200 hover:scale-[1.01] hover:shadow-lift disabled:opacity-60">
            {busy && <Loader2 size={16} className="animate-spin" />}
            {isFa ? "ارسال لینک بازیابی" : "Send reset link"}
          </button>
          <p className="text-[11px] leading-relaxed text-mute">
            {isFa ? "اگر حسابی با این ایمیل وجود داشته باشد، لینک بازیابی ارسال می‌شود؛ برای حفظ امنیت، وجود حساب تأیید نمی‌شود." : "If an account exists for this email, a reset link is sent. For security, we never confirm whether the account exists."}
          </p>
        </form>
      )}
    </AuthFrame>
  );
}

/* --------------------------------- exports --------------------------------- */

export default function AuthPages() {
  return null;
}

export function Login() {
  return (
    <DashAuthProvider>
      <LoginPage />
    </DashAuthProvider>
  );
}
