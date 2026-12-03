import type { Metadata } from "next";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false, noarchive: true },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  if (!process.env.NEXT_PUBLIC_ADMIN_EMAIL) redirect("/");
  return <AuthProvider>{children}</AuthProvider>;
}
