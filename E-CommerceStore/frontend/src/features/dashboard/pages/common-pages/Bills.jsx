import { useEffect, useState } from 'react'
import axios from 'axios'
import styled from 'styled-components'
import { useAuth } from '../../../../context/AuthContext'
import { Table } from '../../../../components/common/Table'
import { Modal } from '../../../../components/common/Modal'

const Header = styled.div`
  padding:1.5rem 1.5rem 1rem 1.5rem;
  border-bottom: 1px solid ${({ theme }) =>theme.border};
`

const BillsSection =styled.div`
  padding: 1.5rem;
`

const EmptyBox =styled.div`
  padding: 3rem;
  text-align:center;
  background-color: ${({ theme }) => theme.surface};
  border : 1px solid${({ theme }) => theme.border};
  border-radius:8px;
  color:${({ theme }) =>theme.textMuted};
`

const ErrorText = styled.p`
  color : ${({ theme })=> theme.danger};
  margin-bottom : 1rem;
  font-size: 0.9rem;
`

const ModalTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom : 0.25rem;
`

const ModalDate =styled.p`
  font-size : 0.85rem;
  color :${({ theme }) => theme.textMuted};
  margin-bottom: 1rem;
`

const ItemList = styled.div`
  border-top: 1px solid ${({ theme }) => theme.border};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  padding:0.75rem 0;
  margin-bottom:1rem;
`

const ItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 0;
  font-size: 0.95rem;
`

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
`

const CloseBtn= styled.button`
  width: 100%;
  padding: 0.65rem;
  background-color:${({ theme })=>theme.primary};
  color:#ffffff;
  border:none;
  border-radius:6px;
  font-weight: 600;

  &:hover{
    background-color: ${({ theme }) => theme.primaryHover};
  }
`

const Bills = () => {
  const { user, token }=useAuth()
  const [orders, setOrders] =useState([])
  const [selectedBill, setSelectedBill] = useState(null);
  const [loading, setLoading] =useState(true)
  const [error, setError] = useState('');

  const isAdmin = user?.role ==='admin'

  useEffect(()=> {
    const fetchBills = async ()=> {
      setLoading(true);
      try{
        const res = await axios.get('http://localhost:5000/api/orders', {
            headers: { Authorization: `Bearer ${token}` }
        })
        const data = res.data.orders ||[];
        setOrders(data)
      } catch(err){
        console.log('Error fetching bills:', err)
        setError('Failed to load bills.')
      } finally{
        setLoading(false)
      }
    }

    fetchBills()
  }, [token])

  const handleRowClick = async (row) => {
    try {
      const res= await axios.get(`http://localhost:5000/api/orders/${row.id}`, {
        headers:{ Authorization: `Bearer ${token}`   },
      })
      // res : { order: {...}, items: [...] }
      setSelectedBill({
        order: res.data.order  ,
        items: res.data.items,
      })
    } catch (err) {
      console.log('Error fetching bill details:', err)
      setError('Could not load invoice details.')
    }
  }

  const columns = isAdmin
    ? [
        { header: 'Bill ID', key: 'billNo' },
        { header: 'Customer', key: 'customer' },
        { header:'Date', key:'date' },
        { header: 'Total Amount',key: 'total'},
      ]
    : [
        { header:'Bill ID', key: 'billNo' },
        { header:'Date', key:'date' },
        { header:'Total Amount',key: 'total' },
      ]

  const tableData=orders.map((order)=> ({
    id: order.id,
    billNo:`#${order.id}`,
    customer:order.user?.name || 'Customer',
    date: new Date(order.createdAt).toLocaleDateString(),
    total: `₹${order.totalAmount}`,
  }))

  return (
    <>
      <Header>
        <h1>{isAdmin ?'All Bills' :'My Bills'}</h1>
      </Header>

      <BillsSection>
        {error && <ErrorText>{error}</ErrorText>}

        {loading ? (
          <EmptyBox>Loading bills...</EmptyBox>
        ) : tableData.length===0 ? (
          <EmptyBox>No bills found yte</EmptyBox>
        ) : (
          <Table
            columns={columns}
            data={tableData}
            onRowClick={handleRowClick}
          />
        )}
      </BillsSection>

      <Modal isOpen={selectedBill !== null} onClose={()=> setSelectedBill(null)}>
        {selectedBill && (
          <div>
            <ModalTitle>Invoice #{selectedBill.order.id}</ModalTitle>
            <ModalDate>Date: {new Date(selectedBill.order.createdAt).toLocaleString()}</ModalDate>

            <ItemList>
              {selectedBill.items.map((item)=> {

                const productName =item.product.name
                const unitPrice =item.priceAtPurchase

                return (
                  <ItemRow key={item.id}>
                    <span>
                      {productName} × {item.quantity}
                    </span>
                    <strong>₹{unitPrice * item.quantity}</strong>
                  </ItemRow>
                )
              })}
            </ItemList>

            <TotalRow>
              <span>Total</span>
              <span>₹{selectedBill.order.totalAmount}</span>
            </TotalRow>

            <CloseBtn type="button" onClick={()=> setSelectedBill(null)}>Close</CloseBtn>
          </div>
        )}
      </Modal>
    </>
  )
}

export default Bills