import { AuthProvider } from "@/lib/auth/AuthContext";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AuthProvider>{children}</AuthProvider>;
}
