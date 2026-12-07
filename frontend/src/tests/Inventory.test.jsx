
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
} from 'vitest'

import {
  render,
  screen,
  fireEvent,
  cleanup,
} from '@testing-library/react'

import { MemoryRouter } from 'react-router-dom'
import Inventory from '../pages/Inventory'

function renderInventory() {
  return render(
    <MemoryRouter>
      <Inventory />
    </MemoryRouter>
  )
}

describe('Inventory', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    cleanup()
  })

  it('displays existing products', () => {
    renderInventory()

    expect(screen.getByText('Laptop HP')).toBeInTheDocument()
    expect(screen.getByText('Office Chair')).toBeInTheDocument()
    expect(screen.getByText('A4 Paper')).toBeInTheDocument()
  })

  it('adds a new product', () => {
    renderInventory()

    fireEvent.click(
      screen.getByRole('button', { name: /add product/i })
    )

    fireEvent.change(
      screen.getByPlaceholderText('Product name'),
      { target: { value: 'Wireless Mouse' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('SKU (unique)'),
      { target: { value: 'PRD-004' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Selling price (KSh)'),
      { target: { value: '1500' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Stock quantity'),
      { target: { value: '20' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Save Product' })
    )

    expect(screen.getByText('Wireless Mouse')).toBeInTheDocument()
    expect(screen.getByText('PRD-004')).toBeInTheDocument()
  })

  it('searches for products', () => {
    renderInventory()

    fireEvent.change(
      screen.getByPlaceholderText('Search products...'),
      { target: { value: 'Laptop' } }
    )

    expect(screen.getByText('Laptop HP')).toBeInTheDocument()
    expect(screen.queryByText('Office Chair')).not.toBeInTheDocument()
  })

  it('deletes a product', () => {
    renderInventory()

    fireEvent.click(
      screen.getByRole('button', { name: 'Delete Laptop HP' })
    )

    expect(screen.queryByText('Laptop HP')).not.toBeInTheDocument()
  })

  it('rejects duplicate product SKUs', () => {
    const alertMock = vi
      .spyOn(window, 'alert')
      .mockImplementation(() => {})

    renderInventory()

    fireEvent.click(
      screen.getByRole('button', { name: /add product/i })
    )

    fireEvent.change(
      screen.getByPlaceholderText('Product name'),
      { target: { value: 'Another Laptop' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('SKU (unique)'),
      { target: { value: 'PRD-001' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Selling price (KSh)'),
      { target: { value: '50000' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Stock quantity'),
      { target: { value: '5' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Save Product' })
    )

    expect(alertMock).toHaveBeenCalled()
    expect(screen.queryByText('Another Laptop')).not.toBeInTheDocument()
  })
})
