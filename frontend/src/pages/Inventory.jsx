
import { useState } from 'react'
import { Plus, Search, Trash2, Package } from 'lucide-react'

const initialProducts = [
  { id: 1, name: 'Laptop HP', sku: 'PRD-001', category: 'Electronics', price: 65000, stock: 12 },
  { id: 2, name: 'Office Chair', sku: 'PRD-002', category: 'Furniture', price: 12000, stock: 5 },
  { id: 3, name: 'A4 Paper', sku: 'PRD-003', category: 'Stationery', price: 650, stock: 40 },
]

export default function Inventory() {
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: 'Electronics',
    price: '',
    stock: '',
  })

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  function handleSubmit(event) {
    event.preventDefault()

    const price = Number(form.price)
    const stock = Number(form.stock)

    if (
      !form.name.trim() ||
      !form.sku.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(stock) ||
      stock < 0 ||
      products.some((product) => product.sku.toLowerCase() === form.sku.trim().toLowerCase())
    ) {
      alert('Enter valid product details. SKU must be unique.')
      return
    }

    setProducts((current) => [
      ...current,
      {
        ...form,
        id: Date.now(),
        name: form.name.trim(),
        sku: form.sku.trim(),
        price,
        stock,
      },
    ])

    setForm({
      name: '',
      sku: '',
      category: 'Electronics',
      price: '',
      stock: '',
    })
    setShowForm(false)
  }

  function deleteProduct(id) {
    setProducts((current) => current.filter((product) => product.id !== id))
  }

  const totalStock = products.reduce((sum, product) => sum + product.stock, 0)
  const lowStock = products.filter((product) => product.stock < 10).length

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Inventory</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage your products and stock levels.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-xl bg-[#059669] px-4 py-3 text-sm font-semibold text-white hover:bg-[#047857]"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary title="Total Products" value={products.length} />
        <Summary title="Total Stock Units" value={totalStock} />
        <Summary title="Low Stock Products" value={lowStock} />
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="grid gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:grid-cols-2"
        >
          <h2 className="font-bold sm:col-span-2">Add New Product</h2>

          <input
            required
            placeholder="Product name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-slate-300 p-3 outline-none focus:border-emerald-500"
          />

          <input
            required
            placeholder="SKU (unique)"
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
            className="rounded-lg border border-slate-300 p-3 outline-none focus:border-emerald-500"
          />

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="rounded-lg border border-slate-300 p-3"
          >
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Stationery</option>
            <option>Clothing</option>
            <option>Food</option>
            <option>Other</option>
          </select>

          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Selling price (KSh)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="rounded-lg border border-slate-300 p-3"
          />

          <input
            required
            type="number"
            min="0"
            step="1"
            placeholder="Stock quantity"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="rounded-lg border border-slate-300 p-3"
          />

          <div className="flex gap-3 sm:col-span-2">
            <button className="rounded-lg bg-[#059669] px-5 py-3 font-semibold text-white">
              Save Product
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-slate-300 px-5 py-3"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] p-5">
          <Search size={19} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] text-[#64748B]">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-t border-slate-100">
                  <td className="p-4 font-semibold">{product.name}</td>
                  <td className="p-4 text-slate-500">{product.sku}</td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">
                    KSh {product.price.toLocaleString('en-KE')}
                  </td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      product.stock < 10
                        ? 'bg-red-100 text-red-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => deleteProduct(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function Summary({ title, value }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
      <Package className="mb-3 text-[#059669]" size={22} />
      <p className="text-sm text-[#64748B]">{title}</p>
      <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">{value}</h2>
    </div>
  )
}
