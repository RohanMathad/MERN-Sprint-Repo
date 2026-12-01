import { useState } from 'react'
import axios from 'axios'
import styled from 'styled-components'
import { useAuth } from '../../../../context/AuthContext'
import { Modal } from '../../../../components/common/Modal'
import api from '../../../../api/axiosInstance'

const Header = styled.div`
  padding: 1.5rem 1.5rem 1rem 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`

const CartSection = styled.div`
  padding: 1.5rem;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  overflow: hidden;

  th,
  td {
    padding: 0.9rem 1rem;
    text-align: left;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    color: ${({ theme }) => theme.text};
  }

  th {
    background-color: ${({ theme }) => theme.primary};
    color: #ffffff;
    font-weight: 600;
  }
`

const QtyBtn = styled.button`
  padding: 0.25rem 0.6rem;
  margin: 0 0.4rem;
  background-color: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  font-weight: 600;
`

const RemoveBtn = styled.button`
  padding: 0.35rem 0.75rem;
  background-color: ${({ theme }) => theme.danger};
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 0.85rem;
`

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.border};
  margin: 1.5rem 0;
`

const BottomRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const TotalText = styled.h2`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.text};
`

const PayBtn = styled.button`
  padding: 0.7rem 2rem;
  background-color: ${({ theme }) => theme.primary};
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;

  &:hover {
    background-color: ${({ theme }) => theme.primaryHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const EmptyBox = styled.div`

    display : flex;
    justify-content: center;
    align-items:center;
    height : 70vh;
    font-size: 1.1rem;
    color: ${({ theme }) => theme.textMuted};  
`

const ErrorText = styled.p`
  color: ${({ theme }) => theme.danger};
  margin-bottom: 1rem;
  font-size: 0.9rem;
`

const ModalTitle = styled.h3`
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
`

const ModalDesc = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 1.25rem;
`

const ModalOkBtn = styled.button`
  padding: 0.55rem 1.25rem;
  background-color: ${({ theme }) => theme.primary};
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-weight: 600;
`

const Cart = () => {
  const { token } = useAuth()
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || [])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const saveCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const handleIncrease = (id) => {
    const updated = cart.map((item) => {
      if (item.id === id && item.quantity < item.stock) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item
    })
    saveCart(updated)
  }

  const handleDecrease = (id) => {
    const updated = cart.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity - 1 }
        }
        return item
      }).filter((item) => item.quantity > 0)

    saveCart(updated)
  }

  const handleRemove = (id) => {
    const updated = cart.filter((item) => item.id !== id)
    saveCart(updated)
  }

  const total =cart.reduce((sum, item) => sum+item.price * item.quantity,0)

  const handlePay = async () => {
    setLoading(true)
    setError('')

    try {

      const orderItems = cart.map((item) => {
        return {
          productId: item.id,
          quantity: item.quantity,
        }
      })

      await api.post('/orders',
        { items: orderItems },
        {headers: { Authorization: `Bearer ${token}`  }}
      )

      localStorage.removeItem('cart')
      setCart([])
      setShowSuccessModal(true)

    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.')
    } finally {
      setTimeout(() => {
        setLoading(false)
      }, 3000)
      
    }
  }

  return (
    <>
      <Header>
        <h1>Cart</h1>
      </Header>

      <CartSection>
        {error && <ErrorText>{error}</ErrorText>}

        {cart.length === 0 ? (
          <EmptyBox>Your cart is empty add items from the shop</EmptyBox>
        ):(
          <>
            <Table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>₹{item.price}</td>
                    <td>
                      <QtyBtn type="button" onClick={() => handleDecrease(item.id)}>-</QtyBtn>
                      {item.quantity}
                      <QtyBtn type="button" onClick={() => handleIncrease(item.id)}>+</QtyBtn>
                    </td>
                    <td>₹{item.price* item.quantity}</td>
                    <td>
                      <RemoveBtn type="button" onClick={() => handleRemove(item.id)}>Remove</RemoveBtn>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <Divider />

            <BottomRow>
              <TotalText>Total: ₹{total}</TotalText>
              <PayBtn type="button" onClick={handlePay} disabled={loading}>
                {loading ? 'Processing...' : 'Pay'}
              </PayBtn>
            </BottomRow>
          </>
        )}
      </CartSection>

      <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)}>
        <ModalTitle>Purchase Completed</ModalTitle>
        <ModalDesc>Your bill has been generated and saved to Bills.</ModalDesc>
        <ModalOkBtn type="button" onClick={() => setShowSuccessModal(false)}>
          Close
        </ModalOkBtn>
      </Modal>
    </>
  )
}

export default Cart