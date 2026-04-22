import { ReactNode } from "react";
import Sidebar from "./Sidebar";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <main className="min-h-screen bg-black text-white flex">
      <Sidebar />
      <section className="flex-1">{children}</section>
    </main>
  );
}