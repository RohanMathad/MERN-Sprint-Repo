// 5

import { useState } from 'react'
import styled from 'styled-components'
import { AppThemeProvider, useTheme } from './context/ThemeContext'
import ItemForm, { Button } from './components/ItemForm'
import ItemTable from './components/ItemTable'

const Container = styled.div`
  max-width: 900px;
  margin: 2.5rem auto;
  padding: 0 1.25rem;
`

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`

const INITIAL_ITEMS = [
  { id: 1, name: 'Mechanical Keyboard', category: 'Electronics', stock: 12 },
  { id: 2, name: 'Ergonomic Chair', category: 'Furniture', stock: 0 },
]

function Dashboard() {
  const { isDark, toggleTheme } = useTheme()
  const [items, setItems] = useState(INITIAL_ITEMS)

  const handleAddItem = (newItem) => {
    setItems((prev) => [newItem, ...prev])
  }

  const handleDeleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <Container>
      <Header>
        <h2>Inventory Tracker</h2>
        <Button onClick={toggleTheme}>
          {isDark ? 'Switch to Light' : 'Switch to Dark'}
        </Button>
      </Header>

      <ItemForm onAddItem={handleAddItem} />
      <ItemTable items={items} onDeleteItem={handleDeleteItem} />
    </Container>
  )
}

export default function App() {
  return (
    <AppThemeProvider>
      <Dashboard />
    </AppThemeProvider>
  )
}