// 4

import styled from 'styled-components'
import { Button } from './ItemForm'

const TableWrapper = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  overflow: hidden;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  thead {
    background: ${({ theme }) => theme.surfaceAlt};
    border-bottom: 1px solid ${({ theme }) => theme.border};
  }

  th,
  td {
    padding: 0.85rem 1rem;
    font-size: 0.92rem;
  }

  th {
    font-weight: 600;
    color: ${({ theme }) => theme.textMuted};
  }

  tbody tr {
    border-bottom: 1px solid ${({ theme }) => theme.border};

    &:last-child {
      border-bottom: none;
    }

    &:hover {
      background: ${({ theme }) => theme.surfaceAlt};
    }
  }
`

// Prop-driven conditional styling
const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${({ theme, $inStock }) =>
    $inStock ? theme.successBg : theme.dangerBg};
  color: ${({ theme, $inStock }) =>
    $inStock ? theme.successText : theme.dangerText};
`

// Component extension (replaces SCSS @extend)
const DeleteButton = styled(Button)`
  padding: 0.35rem 0.75rem;
  font-size: 0.82rem;
  background: ${({ theme }) => theme.danger};

  &:hover {
    opacity: 0.85;
    background: ${({ theme }) => theme.danger};
  }
`

const EmptyState = styled.p`
  padding: 2rem;
  text-align: center;
  color: ${({ theme }) => theme.textMuted};
`

export default function ItemTable({ items, onDeleteItem }) {
  if (items.length === 0) {
    return (
      <TableWrapper>
        <EmptyState>No items yet. Add one using the form above.</EmptyState>
      </TableWrapper>
    )
  }

  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const inStock = item.stock > 0
            return (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock}</td>
                <td>
                  <StatusBadge $inStock={inStock}>
                    {inStock ? 'In Stock' : 'Out of Stock'}
                  </StatusBadge>
                </td>
                <td>
                  <DeleteButton onClick={() => onDeleteItem(item.id)}>
                    Delete
                  </DeleteButton>
                </td>
              </tr>
            )
          })}
        </tbody>
      </Table>
    </TableWrapper>
  )
}