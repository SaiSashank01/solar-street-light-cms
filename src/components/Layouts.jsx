import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Home,
  LampDesk,
  LayoutDashboard,
  LogIn,
  LogOut,
  Map,
  Menu,
  PieChart,
  Sun,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, canViewWorkspace, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/survey', label: 'Community Survey' },
    { to: '/report', label: 'Report Problem' },
    { to: '/solar', label: 'Solar Guide' },
    { to: '/project', label: 'Project Info' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f1b38]">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm">
              <Sun size={21} />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-bold text-[#0f1b38]">
                Bhogapuram Solar
              </span>
              <span className="block text-[11px] font-medium text-emerald-700">
                Community Management System
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0f1b38]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {canViewWorkspace && (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
            )}
            {user ? (
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#0f1b38]">
                  {user.name} · {user.role}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f1b38] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#16264d]"
              >
                <LogIn size={15} /> Sign in
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {canViewWorkspace && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <LayoutDashboard size={16} /> Open Dashboard
                </Link>
              )}
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                  className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700"
                >
                  <LogOut size={15} /> Sign out ({user.role})
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#0f1b38] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <LogIn size={15} /> Sign in / Register
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <div className="flex-1">
        <Outlet />
      </div>

      <footer className="border-t border-slate-200 bg-[#091124] text-slate-300 no-print">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-emerald-600 text-white">
                <Sun size={17} />
              </span>
              <span className="font-display text-sm font-bold text-white">
                Solar Street Light Community System
              </span>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              Community Service Project studying street lighting, outages, and solar feasibility in
              Bhogapuram Village, Eluru, Andhra Pradesh.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Quick Links</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <Link to="/survey" className="hover:text-white">Community Survey</Link>
              <Link to="/report" className="hover:text-white">Report Problem</Link>
              <Link to="/solar" className="hover:text-white">Solar Energy Guide</Link>
              <Link to="/project" className="hover:text-white">Project Info</Link>
              <Link to="/dashboard" className="hover:text-white">Admin Dashboard</Link>
              <Link to="/login" className="hover:text-white">Sign In</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Academic Team</p>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              Dept. of Artificial Intelligence & Data Science
              <br />
              Ramachandra College of Engineering (Autonomous), Eluru
              <br />
              Guide: Mrs. G. Ramya Krishna · 25-05-2026 to 18-07-2026
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-500">
          © 2026 Solar Street Light Community Management & Feasibility System · Bhogapuram, Eluru
        </div>
      </footer>
    </div>
  );
}

const SIDEBAR_ITEMS = [
  { to: '/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard, group: 'Overview' },
  { to: '/surveys', label: 'Survey Responses', icon: ClipboardList, group: 'Community Data' },
  { to: '/streetlights', label: 'Street Lights', icon: LampDesk, group: 'Infrastructure' },
  { to: '/complaints', label: 'Maintenance Reports', icon: AlertTriangle, group: 'Infrastructure' },
  { to: '/map', label: 'Location Mapping', icon: Map, group: 'Infrastructure' },
  { to: '/analytics', label: 'Analytics & Exports', icon: PieChart, group: 'Insights' },
  { to: '/activities', label: 'Project Activities', icon: CalendarDays, group: 'Insights' },
];

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderNav = (mobile = false) =>
    ['Overview', 'Community Data', 'Infrastructure', 'Insights'].map((group) => (
      <div key={group}>
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          {group}
        </p>
        <div className="space-y-1">
          {SIDEBAR_ITEMS.filter((item) => item.group === group).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => mobile && setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    ));

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f1b38] lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col bg-[#091124] px-4 py-5 text-white no-print lg:flex">
        <Link to="/" className="mb-6 flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-emerald-600 text-white">
            <Sun size={19} />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold text-white">Bhogapuram Solar</span>
            <span className="block text-[11px] text-emerald-300">Smart Energy Platform</span>
          </div>
        </Link>

        <nav className="flex-1 space-y-5 overflow-y-auto pr-1">{renderNav(false)}</nav>

        <div className="mt-4 space-y-1 border-t border-white/10 pt-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Home size={15} /> Public Home Page
          </Link>
          <Link
            to="/project"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <GraduationCap size={15} /> Academic Info
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/15"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-col lg:col-start-2">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur no-print sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
              className="grid size-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
              <BarChart3 size={15} className="text-emerald-600" />
              <span>Bhogapuram Village · Eluru, AP</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/survey"
              className="hidden items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              Survey Form <ExternalLink size={12} />
            </Link>
            <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5">
              <div className="text-right leading-tight">
                <p className="text-xs font-bold text-[#0f1b38]">{user?.name}</p>
                <p className="text-[11px] font-medium text-emerald-700">
                  {user?.role} {isAdmin ? '· Full Access' : '· View Mode'}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden no-print">
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 bg-[#091124]/60 backdrop-blur-xs"
            />
            <aside className="absolute inset-y-0 left-0 flex w-[280px] flex-col bg-[#091124] px-4 py-5 text-white shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display text-sm font-bold">Bhogapuram Solar</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="grid size-9 place-items-center rounded-lg hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 space-y-5 overflow-y-auto">{renderNav(true)}</nav>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-4 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-300 hover:bg-rose-500/15"
              >
                <LogOut size={16} /> Sign out
              </button>
            </aside>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
