import { ReactNode } from "react";

export default function DashboardShell({
  sidebar,
  children,
}: {
  sidebar: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-65px)] flex-col md:flex-row">
      {sidebar}
      <main className="flex-1 bg-canvas px-4 py-6 md:px-8 md:py-8">{children}</main>
    </div>
  );
}
