import { Sidebar } from './sidebar';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-screen grid-cols-[4rem_1fr]">
      <Sidebar />
      <main className="overflow-auto">{children}</main>
    </div>
  );
}
