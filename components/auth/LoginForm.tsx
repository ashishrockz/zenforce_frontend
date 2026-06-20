"use client";

import { Button, cn } from "@heroui/react";
import { useState } from "react";
import { FormField } from "@/components/forms/FormField";

interface SSOProvider {
  id: "google" | "microsoft";
  label: string;
}

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>;
  onSSOLogin?: (provider: "google" | "microsoft") => void;
  ssoProviders?: SSOProvider[];
  logoSlot?: React.ReactNode;
  companyName?: string;
  isLoading?: boolean;
  error?: string;
  className?: string;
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

export function LoginForm({
  onSubmit,
  onSSOLogin,
  ssoProviders = [],
  logoSlot,
  companyName = "Zenforce",
  isLoading,
  error,
  className,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit(email, password);
  }

  return (
    <div className={cn("mx-auto w-full max-w-sm", className)}>
      <div className="mb-8 text-center">
        {logoSlot ?? (
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground text-xl font-bold">
            Z
          </div>
        )}
        <h1 className="text-2xl font-bold text-foreground">Sign in to {companyName}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Enter your credentials to continue</p>
      </div>

      {ssoProviders.length > 0 && (
        <>
          <div className="flex flex-col gap-2">
            {ssoProviders.map((p) => (
              <Button
                key={p.id}
                variant="outline"
                fullWidth
                onPress={() => onSSOLogin?.(p.id)}
                isDisabled={isLoading}
              >
                {PROVIDER_ICONS[p.id]}
                Continue with {p.label}
              </Button>
            ))}
          </div>
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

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
          isDisabled={isLoading || !email || !password}
        >
          {isLoading ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
