
import {
  Banknote,
  ShoppingCart,
  Package,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import StatCard from '../components/StatCard'

const salesData = [
  { month: 'Jan', sales: 12000 },
  { month: 'Feb', sales: 18000 },
  { month: 'Mar', sales: 15000 },
  { month: 'Apr', sales: 24000 },
  { month: 'May', sales: 21000 },
  { month: 'Jun', sales: 32000 },
]

const transactions = [
  { id: 'INV-001', customer: 'John Kamau', amount: 12500, status: 'Paid' },
  { id: 'INV-002', customer: 'Mary Wanjiku', amount: 8400, status: 'Pending' },
  { id: 'INV-003', customer: 'Peter Mwangi', amount: 15600, status: 'Paid' },
  { id: 'INV-004', customer: 'Grace Njeri', amount: 6200, status: 'Paid' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Here's an overview of your business performance.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="KSh 284,500"
          change="+12.5% from last month"
          icon={Banknote}
          color="bg-emerald-100 text-emerald-600"
        />

        <StatCard
          title="Total Sales"
          value="1,248"
          change="+8.2% from last month"
          icon={ShoppingCart}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Products"
          value="356"
          change="12 low-stock products"
          icon={Package}
          color="bg-orange-100 text-orange-600"
        />

        <StatCard
          title="Customers"
          value="892"
          change="+15 new customers"
          icon={Users}
          color="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">Sales Performance</h2>
              <p className="text-sm text-slate-500">Sample monthly sales data</p>
            </div>
            <span className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
              2026
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Business Summary</h2>

          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Completed orders</p>
                <p className="mt-1 text-xl font-bold">1,120</p>
              </div>
              <ArrowUpRight className="text-emerald-500" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Pending orders</p>
                <p className="mt-1 text-xl font-bold">28</p>
              </div>
              <ArrowDownRight className="text-orange-500" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Low stock items</p>
                <p className="mt-1 text-xl font-bold">12</p>
              </div>
              <Package className="text-red-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-6">
          <h2 className="font-bold text-slate-900">Recent Transactions</h2>
          <p className="text-sm text-slate-500">Illustrative sample transactions</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4">Invoice</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-t border-slate-100">
                  <td className="px-6 py-4 font-medium">{transaction.id}</td>
                  <td className="px-6 py-4">{transaction.customer}</td>
                  <td className="px-6 py-4">
                    KSh {transaction.amount.toLocaleString('en-KE')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      transaction.status === 'Paid'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
