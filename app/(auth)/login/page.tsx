"use client";

import { useState } from "react";
import { Button, cn } from "@heroui/react";
import { FormField } from "@/components/forms/FormField";
import { useRouter } from "next/navigation";
import { DEMO_ACCOUNTS, login } from "@/lib/auth";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const PROVIDER_ICONS: Record<string, React.ReactNode> = {
  google: (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  ),
  microsoft: (
    <svg className="h-4 w-4" viewBox="0 0 21 21">
      <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
      <rect x="11" y="1" width="9" height="9" fill="#7fba00"/>
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>
      <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
    </svg>
  ),
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const account = login(email, password);
    if (!account) {
      setError("Invalid email or password. Try one of the demo accounts below.");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
  }

  function quickLogin(accountEmail: string, accountPassword: string) {
    setEmail(accountEmail);
    setPassword(accountPassword);
    setError("");
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Left panel — demo accounts */}
      <div className="hidden w-80 flex-shrink-0 border-r border-border bg-background p-8 lg:flex lg:flex-col lg:justify-center">
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Demo Accounts
        </p>
        <p className="mb-6 text-sm text-muted-foreground">
          Click any account to auto-fill credentials
        </p>

        <div className="space-y-3">
          {DEMO_ACCOUNTS.map((a) => (
            <button
              key={a.email}
              type="button"
              onClick={() => quickLogin(a.email, a.password)}
              className={cn(
                "w-full rounded-xl border border-border bg-muted/30 p-3 text-left transition-all",
                "hover:border-primary/40 hover:bg-primary/5 hover:shadow-sm",
                email === a.email && "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn("flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white", a.color)}>
                  {initials(a.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.roleLabel}</p>
                </div>
              </div>
              <div className="mt-2.5 space-y-0.5 rounded-md bg-muted/60 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground">
                <div className="flex justify-between gap-2">
                  <span className="opacity-60">email</span>
                  <span className="truncate text-foreground">{a.email}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="opacity-60">pass</span>
                  <span className="text-foreground">{a.password}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-6 text-[11px] text-muted-foreground">
          This is a demo environment — no real data is stored.
        </p>
      </div>

      {/* Right panel — login form */}
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground text-xl font-bold">
              Z
            </div>
            <h1 className="text-2xl font-bold text-foreground">Sign in to Zenforce</h1>
            <p className="mt-1 text-sm text-muted-foreground">Workforce management platform</p>
          </div>

          {/* SSO buttons */}
          <div className="flex flex-col gap-2 mb-5">
            {(["google", "microsoft"] as const).map((id) => (
              <Button key={id} variant="outline" fullWidth isDisabled={loading}>
                {PROVIDER_ICONS[id]}
                Continue with {id === "google" ? "Google" : "Microsoft"}
              </Button>
            ))}
          </div>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or sign in with email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
                {error}
              </div>
            )}

            <FormField
              label="Email"
              name="email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={setEmail}
              required
            />
            <FormField
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={setPassword}
              required
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isDisabled={loading || !email || !password}
            >
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          {/* Mobile demo hint */}
          <div className="mt-6 rounded-xl border border-border bg-muted/30 p-4 lg:hidden">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Demo Accounts
            </p>
            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => quickLogin(a.email, a.password)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-left text-xs hover:border-primary/40 hover:bg-primary/5 transition-colors"
                >
                  <span className="font-medium text-foreground">{a.roleLabel}:</span>{" "}
                  <span className="font-mono text-muted-foreground">{a.email} / {a.password}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
