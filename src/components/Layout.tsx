import { Link, Outlet, useLocation } from 'react-router-dom';
import { Search, Home, UserPlus, Users, Shield } from 'lucide-react';
import { cn } from '../lib/utils';

export function Layout() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Search', path: '/search', icon: Search },
    { name: 'Submit Player', path: '/submit', icon: UserPlus },
    { name: 'Teams', path: '/teams', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-yellow-500/30">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-yellow-500" />
            <span className="text-xl font-bold tracking-tighter text-white">
              SEARCH<span className="text-yellow-500">FF</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-yellow-500",
                    isActive ? "text-yellow-500" : "text-zinc-400"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="md:hidden">
            {/* Mobile menu placeholder */}
            <Shield className="h-6 w-6 text-yellow-500" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-zinc-500">
          <p>© 2026 SEARCH FF. AI-Powered Esports Recruitment.</p>
        </div>
      </footer>
    </div>
  );
}
