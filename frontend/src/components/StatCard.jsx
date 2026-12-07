
export default function StatCard({ title, value, change, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#64748B]">{title}</p>

        <div className="rounded-xl bg-[#D1FAE5] p-3 text-[#059669]">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-[#0F172A]">
        {value}
      </h3>

      <p className="mt-2 text-sm text-[#059669]">{change}</p>
    </div>
  )
}
