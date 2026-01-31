import { MainNav } from "@/components/layout/main-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />
      <main className="mx-auto max-w-4xl pb-20">{children}</main>
    </div>
  );
}
