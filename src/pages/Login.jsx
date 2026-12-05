import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, LockKeyhole, ShieldCheck, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DEMO_ACCOUNTS = [
  {
    label: 'Admin (Full Access)',
    email: 'admin@bhogapuram-solar.edu',
    password: 'Admin@123',
    role: 'Admin',
  },
  {
    label: 'Student (View Data)',
    email: 'student@rce.edu',
    password: 'Student@123',
    role: 'Student',
  },
  {
    label: 'Community Member',
    email: 'resident@bhogapuram.in',
    password: 'Resident@123',
    role: 'Community Member',
  },
];

export default function Login() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Community Member',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const redirectByRole = (role) => {
    if (role === 'Admin' || role === 'Student') {
      navigate('/dashboard');
    } else {
      navigate('/survey');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user =
        mode === 'login'
          ? await login({ email: form.email, password: form.password })
          : await register(form);
      redirectByRole(user.role);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (account) => {
    setMode('login');
    setError('');
    setForm((prev) => ({
      ...prev,
      email: account.email,
      password: account.password,
    }));
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-5xl items-center px-4 py-12 sm:px-6">
      <div className="grid w-full gap-8 lg:grid-cols-12">
        {/* Auth Form Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
              {mode === 'login' ? <LockKeyhole size={22} /> : <UserPlus size={22} />}
            </span>
            <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`rounded-lg px-3.5 py-1.5 transition ${
                  mode === 'login' ? 'bg-white text-[#0f1b38] shadow-xs' : 'text-slate-600'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`rounded-lg px-3.5 py-1.5 transition ${
                  mode === 'register' ? 'bg-white text-[#0f1b38] shadow-xs' : 'text-slate-600'
                }`}
              >
                Register
              </button>
            </div>
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold text-[#0f1b38]">
            {mode === 'login' ? 'Sign in to Bhogapuram Solar' : 'Create a New Account'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Role-based access for Admins, Students, and Community Members.
          </p>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <label className="block text-sm font-medium text-slate-700">
                Full Name *
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
                />
              </label>
            )}

            <label className="block text-sm font-medium text-slate-700">
              Email Address *
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Password *
              <input
                required
                type="password"
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Minimum 6 characters"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-emerald-500"
              />
            </label>

            {mode === 'register' && (
              <label className="block text-sm font-medium text-slate-700">
                Account Role *
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="Community Member">Community Member (Surveys &amp; Reports)</option>
                  <option value="Student">Student (View Project Data &amp; Analytics)</option>
                  <option value="Admin">Admin (Full Management Access)</option>
                </select>
              </label>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0f1b38] text-sm font-semibold text-white transition hover:bg-[#16264d] disabled:opacity-60"
            >
              {loading
                ? 'Authenticating…'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>
        </div>

        {/* Viva Quick-Fill Panel */}
        <aside className="flex flex-col justify-between rounded-3xl bg-[#091124] p-6 text-white sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
              <ShieldCheck size={14} /> Project Review &amp; Viva Accounts
            </span>
            <h2 className="mt-4 font-display text-xl font-bold">Role-Based Access Control</h2>
            <p className="mt-2 text-xs leading-6 text-slate-300">
              Click any seeded account below to auto-fill credentials for testing Admin, Student, or
              Community Member permissions:
            </p>

            <div className="mt-5 space-y-3">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => fillDemo(acc)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 p-3.5 text-left transition hover:border-emerald-400/50 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-emerald-300">{acc.label}</span>
                    <KeyRound size={14} className="text-slate-400" />
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{acc.email}</p>
                  <p className="text-[11px] text-slate-400">Password: {acc.password}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-slate-300">
            <strong className="text-white">Role Permissions:</strong>
            <ul className="mt-1.5 space-y-1">
              <li>• <strong>Admin:</strong> Full CRUD on lights, complaints, locations, activities &amp; exports.</li>
              <li>• <strong>Student:</strong> Read-only access to dashboard, surveys, analytics &amp; map.</li>
              <li>• <strong>Community Member:</strong> Submit surveys &amp; report street-light problems.</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
