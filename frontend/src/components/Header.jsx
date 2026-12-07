
import { Bell, Search, UserCircle } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800">
          Business Overview
        </h2>
        <p className="text-sm text-slate-500">
          Manage your business operations
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            placeholder="Search..."
            className="w-36 bg-transparent text-sm outline-none"
          />
        </div>

        <button aria-label="Notifications">
          <Bell size={20} className="text-slate-600" />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-slate-500" />
          <span className="hidden text-sm font-medium md:block">
            Administrator
          </span>
        </div>
      </div>
    </header>
  )
}
