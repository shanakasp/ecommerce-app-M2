import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-50 relative">
      <div className="neon-blob neon-blob--lg top-10 left-1/2 -translate-x-1/2" aria-hidden />
      <div className="neon-blob neon-blob--md top-24 left-16" aria-hidden />
      <div className="neon-blob neon-blob--sm bottom-20 right-14" aria-hidden />
      <Header />
      <main className="flex-1 animate-fade-in animation-fill-both">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
