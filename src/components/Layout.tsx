import { Outlet, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'ホーム', icon: '🏠' },
  { to: '/mountains', label: '山一覧', icon: '⛰️' },
  { to: '/collection', label: 'コレクション', icon: '🃏' },
];

export default function Layout() {
  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-3 shadow-md">
        <h1 className="text-lg font-bold tracking-wide">🏔️ 山トレーディングカード</h1>
      </header>

      <main className="max-w-lg mx-auto px-4 py-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-lg mx-auto flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center py-2 text-xs transition-colors ${
                  isActive
                    ? 'text-emerald-600 font-bold'
                    : 'text-gray-500 hover:text-gray-700'
                }`
              }
            >
              <span className="text-xl mb-0.5">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
