import {
  LayoutDashboard,
  FileText,
  Users,
  BookOpen,
  Settings,
  LogOut,
  Menu,
  X,
  BarChart3,
  PenTool,
  CheckSquare,
  Share2,
  Newspaper,
} from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';
import FlashMessage from '@/Components/FlashMessage';
import { useState, useRef, useEffect } from 'react';

export default function AuthenticatedLayout({ children }) {
  const user = usePage().props.auth.user;
  const flash = usePage().props.flash;
  const pendingReviewCount = usePage().props.pendingReviewCount ?? 0;
  const pendingAdminCount = usePage().props.pendingAdminCount ?? 0;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);
  const currentRoute = route().current();

  // Auto-collapse/expand sidebar based on mouse position
  useEffect(() => {
    const handleMouseEnter = () => setSidebarOpen(true);
    const handleMouseLeave = () => setSidebarOpen(false);

    const sidebar = sidebarRef.current;
    if (sidebar) {
      sidebar.addEventListener('mouseenter', handleMouseEnter);
      sidebar.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        sidebar.removeEventListener('mouseenter', handleMouseEnter);
        sidebar.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);

  const navItems = [
    {
      label: 'Dashboard',
      href: route('dashboard'),
      icon: LayoutDashboard,
      active: currentRoute === 'dashboard',
    },
    {
      label: 'Mes Articles',
      href: route('articles.index'),
      icon: FileText,
      active: currentRoute?.startsWith('articles'),
    },
    {
      label: 'Publications',
      href: route('publications'),
      icon: Newspaper,
      active: currentRoute === 'publications',
    },
    {
      label: 'Volumes',
      href: route('volumes.index'),
      icon: BookOpen,
      active: currentRoute === 'volumes',
    },
  ];

  // Role-based additional items
  if (user?.roles?.some((r) => r.name === 'admin')) {
    navItems.push({
      label: 'Administration',
      href: route('admin.index'),
      icon: BarChart3,
      active: currentRoute === 'admin.index',
      pending: pendingAdminCount,
    });
    navItems.push({
      label: 'Utilisateurs',
      href: route('admin.users'),
      icon: Users,
      active: currentRoute?.startsWith('admin.users'),
    });
  }

  const canReview = user?.roles?.some((r) => r.name === 'reviewer' || r.name === 'editeur');

  if (canReview) {
    navItems.push({
      label: 'Mes Évaluations',
      href: route('reviewer.index'),
      icon: CheckSquare,
      active: currentRoute === 'reviewer.index',
      pending: pendingReviewCount,
    });
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed left-0 top-0 z-40 flex h-full flex-col bg-slate-900 text-white transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } border-r border-slate-800`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
          {sidebarOpen ? (
            <Link href="/" className="flex items-center gap-4 font-bold text-lg">
              <BookOpen className="h-6 w-6 text-gray-400" />
              <span className="bg-slate-300 from-gray-400 to-gray-600 bg-clip-text text-transparent">
                Journal
              </span>
            </Link>
          ) : (
            <Link href="/" className="flex h-full w-full items-center justify-center">
              <BookOpen className="h-6 w-6 text-gray-400" />
            </Link>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-gray-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
                {item.pending > 0 && (
                  <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500 ring-1 ring-white" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="border-t border-slate-800 p-4">
          <div className={`flex items-center gap-3 rounded-lg p-3 ${sidebarOpen ? 'bg-slate-800' : ''}`}>
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-500 font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
            {sidebarOpen && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{user.name}</p>
                <p className="truncate text-xs text-slate-400">{user.email}</p>
              </div>
            )}
          </div>

          <div className="mt-3 space-y-1">
            <Link
              href={route('profile.edit')}
              className="flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800"
            >
              <Settings className="h-5 w-5" />
              {sidebarOpen && <span>Paramètres</span>}
            </Link>
            <Link
              href={route('logout')}
              method="post"
              as="button"
              className="w-full flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800"
            >
              <LogOut className="h-5 w-5" />
              {sidebarOpen && <span>Se Déconnecter</span>}
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex flex-1 flex-col transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Bar */}
        <header className="flex h-16 items-center border-b border-slate-200 bg-white px-6 shadow-sm">
          <div className="text-sm text-slate-600">
            Connecté en tant que: <strong>{user.name}</strong> ({user.roles?.map(r => r.name).join(', ') || 'Lecteur'})
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 flex flex-col gap-6">
            <FlashMessage message={flash?.success} type="success" />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
