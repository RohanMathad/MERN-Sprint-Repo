// 3    

import { useState } from 'react'
import styled from 'styled-components'

const FormCard = styled.form`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 0.75rem;
  align-items: end;
  padding: 1.25rem;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  margin-bottom: 1.5rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  label {
    font-size: 0.85rem;
    font-weight: 600;
    color: ${({ theme }) => theme.textMuted};
  }
`

// Integration Example: reads BOTH `theme` (Context) and `$hasError` (Prop)
const Input = styled.input`
  padding: 0.55rem 0.75rem;
  border-radius: 6px;
  font-size: 0.95rem;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.danger : theme.border)};

  &:focus {
    outline: none;
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.danger : theme.primary};
  }
`

// Reuses Input styles for <select> using `as="select"` or styled(Input)
const Select = styled(Input).attrs({ as: 'select' })``

export const Button = styled.button`
  padding: 0.55rem 1.1rem;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.primaryHover};
  }
`

const ItemForm = ({ onAddItem }) => {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Electronics')
  const [stock, setStock] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const nameError = submitted && !name.trim()
  const stockError = submitted && (stock === '' || Number(stock) < 0)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    if (!name.trim() || stock === '' || Number(stock) < 0) return

    onAddItem({
      id: Date.now(),
      name: name.trim(),
      category,
      stock: Number(stock),
    })

    // Reset form
    setName('')
    setStock('')
    setSubmitted(false)
  }

  return (
    <FormCard onSubmit={handleSubmit}>
      <Field>
        <label>Product Name</label>
        <Input
          type="text"
          placeholder="e.g. USB-C Hub"
          value={name}
          $hasError={nameError}
          onChange={(e) => setName(e.target.value)}
        />
      </Field>

      <Field>
        <label>Category</label>
        <Select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Furniture">Furniture</option>
        </Select>
      </Field>

      <Field>
        <label>Stock Qty</label>
        <Input
          type="number"
          placeholder="0"
          value={stock}
          $hasError={stockError}
          onChange={(e) => setStock(e.target.value)}
        />
      </Field>

      <Button type="submit">+ Add Item</Button>
    </FormCard>
  )
}

export default ItemForm