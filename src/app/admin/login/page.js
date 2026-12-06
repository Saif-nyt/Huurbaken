"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Field, Input } from "@/components/form/Field";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import { authClient, useSession } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const { data, isPending } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isPending && data?.user) {
      router.replace("/admin/dashboard");
    }
  }, [isPending, data, router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
    });

    if (signInError) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    router.replace("/admin/dashboard");
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-forest p-12 lg:flex">
        <Logo />
        <div>
          <p className="eyebrow text-gold">Internal access</p>
          <h1 className="mt-4 max-w-sm font-serif text-3xl text-ivory">
            Property acquisition management.
          </h1>
        </div>
        <p className="text-xs text-ivory/50">
          Huurbaken · Administrator area
        </p>
      </div>

      <div className="flex items-center justify-center bg-ivory px-6 py-16">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo variant="dark" />
          </div>

          <h2 className="text-2xl text-forest">Administrator sign in</h2>
          <p className="mt-2 text-sm text-muted">
            Enter your credentials to access the dashboard.
          </p>

          <div className="mt-8 space-y-5">
            <Field id="email" label="Email" required>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <Field id="password" label="Password" required>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </Field>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-5 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}