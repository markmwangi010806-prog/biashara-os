
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Truck,
  ChartNoAxesCombined,
  Settings,
  Store,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Inventory', path: '/inventory', icon: Package },
  { name: 'Sales', path: '/sales', icon: ShoppingCart },
  { name: 'Customers', path: '/customers', icon: Users },
  { name: 'Suppliers', path: '/suppliers', icon: Truck },
  { name: 'Reports', path: '/reports', icon: ChartNoAxesCombined },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#0F172A] px-5 py-6 text-white">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-[#10B981] p-2 text-white">
          <Store size={23} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">BiasharaOS</h1>
          <p className="text-xs text-slate-400">Business management</p>
        </div>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                isActive
                  ? 'bg-[#10B981] text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-xl bg-[#1E293B] p-4">
        <p className="text-sm font-semibold text-white">BiasharaOS</p>
        <p className="mt-1 text-xs text-slate-400">
          Manage your business smarter.
        </p>
      </div>
    </aside>
  )
}
