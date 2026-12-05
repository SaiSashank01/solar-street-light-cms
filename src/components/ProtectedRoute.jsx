import { Navigate, Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f8fafc]">
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
          <p className="text-sm font-medium text-slate-600">Verifying session…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <main className="mx-auto flex min-h-[75vh] max-w-lg items-center px-4">
        <div className="w-full rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-600">
            <ShieldAlert size={28} />
          </span>
          <h1 className="mt-4 font-display text-xl font-bold text-[#0f1b38]">Access Restricted</h1>
          <p className="mt-2 text-sm text-slate-600">
            Your current role (<strong>{user.role}</strong>) does not have permission to open this workspace section.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/"
              className="rounded-lg bg-[#0f1b38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16264d]"
            >
              Return Home
            </Link>
            <Link
              to="/survey"
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Submit Survey
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return children;
}
