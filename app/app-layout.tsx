import { Navbar } from '@/components/layout/navbar';
import { Sidebar } from '@/components/layout/sidebar';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-base text-[#e0e0e0] flex selection:bg-brand-primary/30 relative overflow-hidden">
      {/* Immersive Background Orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-primary rounded-full blur-[150px] opacity-[0.12] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-brand-secondary rounded-full blur-[120px] opacity-[0.08] pointer-events-none z-0" />

      <Sidebar />
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen relative z-10">
        <Navbar />
        <main className="flex-1 p-6 lg:p-10 pt-24 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
