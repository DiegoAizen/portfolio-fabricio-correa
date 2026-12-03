"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const allowedAdminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();
  const isAuthorizedAdmin = Boolean(user?.email && allowedAdminEmail && user.email.toLowerCase() === allowedAdminEmail);

  useEffect(() => {
    if (!loading && !isAuthorizedAdmin) router.replace("/admin/login?reason=not-authorized");
  }, [isAuthorizedAdmin, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lime-400 mx-auto mb-4" />
          <p className="text-zinc-400">Comprobando acceso...</p>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) return null;
  return <>{children}</>;
}
