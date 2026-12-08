    import { useEffect, useState } from "react"
import axios from 'axios'
import styled from "styled-components"
import { useAuth } from '../../../../context/AuthContext'
import { Table } from '../../../../components/common/Table'
import { Modal } from '../../../../components/common/Modal'
import api from "../../../../api/axiosInstance"

const Header= styled.div`
  padding: 1.5rem 1.5rem 1rem 1.5rem;
  border-bottom :1px solid ${({theme}) => theme.border};
  display:flex;
  justify-content: space-between;
  align-items :center
`

const AddBtn =styled.button`
  padding: 0.6rem 1.2rem;
  background-color : ${({theme}) => theme.primary};
  color:#ffffff;
  border: none;
  border-radius :6px;
  font-size: 0.95rem;
  font-weight:600;

  &:hover {
    background-color: ${({theme}) => theme.primaryHover}
  }
`

const ProductsSection= styled.div`
  padding:1.5rem;
`

const ActionGroup = styled.div`
  display:flex;
  gap : 0.5rem
`

const EditBtn= styled.button`
  padding : 0.35rem 0.75rem;
  background-color: ${({theme}) => theme.primary};
  color:#ffffff;
  border: none;
  border-radius:4px;
  font-size :0.85rem;
`

const DeleteBtn =styled.button`
  padding: 0.35rem 0.75rem;
  background-color : ${({theme}) => theme.danger};
  color: #ffffff;
  border:none;
  border-radius: 4px;
  font-size:0.85rem
`

const EmptyBox= styled.div`
  padding: 3rem;
  text-align : center;
  background-color: ${({theme}) => theme.surface};
  border: 1px solid ${({theme}) => theme.border};
  border-radius :8px;
  color: ${({theme}) => theme.textMuted};
`

const ErrorText = styled.p`
  color: ${({theme}) => theme.danger};
  margin-bottom : 1rem;
  font-size:0.9rem
`

const ModalTitle= styled.h3`
  font-size :1.15rem;
  margin-bottom: 1rem;
`

const Form =styled.form`
  display: flex;
  flex-direction:column;
  gap : 0.85rem;
`

const InputGroup= styled.div`
  display:flex;
  flex-direction : column;
  gap: 0.3rem
`

const Label = styled.label`
  font-size :0.85rem;
  font-weight: 500;
  color: ${({theme}) => theme.text};
`

const Input= styled.input`
  padding: 0.6rem 0.75rem;
  border :1px solid ${({theme}) => theme.border};
  border-radius: 6px;
  background-color: ${({theme}) => theme.bg};
  color : ${({theme}) => theme.text};
  font-size: 0.9rem;

  &:focus {
    outline:none;
    border-color : ${({theme}) => theme.primary}
  }
`

const ModalActions =styled.div`
  display: flex;
  justify-content:flex-end;
  gap : 0.75rem;
  margin-top: 1rem;
`

const CancelBtn= styled.button`
  padding : 0.55rem 1rem;
  border-radius: 6px;
  border:1px solid ${({theme}) => theme.border};
  background-color : ${({theme}) => theme.bg};
  color: ${({theme}) => theme.text};
  font-weight: 500
`

const SaveBtn = styled.button`
  padding: 0.55rem 1.1rem;
  border-radius :6px;
  border: none;
  background-color: ${({theme}) => theme.primary};
  color:#ffffff;
  font-weight : 600;
`

const ConfirmDeleteBtn= styled.button`
  padding: 0.55rem 1.1rem;
  border-radius: 6px;
  border :none;
  background-color: ${({theme}) => theme.danger};
  color : #ffffff;
  font-weight: 600
`

const ModalText =styled.p`
  font-size :0.95rem;
  color: ${({theme}) => theme.textMuted};
  margin-bottom: 1.25rem;
`

const Products= () => {
  const {token} = useAuth();
  const [products,setProducts] = useState([])
  const [loading, setLoading] =useState(true);
  const [error,setError] = useState('')

  const [showFormModal, setShowFormModal] = useState(false);
  const [editingProduct,setEditingProduct] =useState(null)
  const [name, setName] = useState('');
  const [description,setDescription] = useState("")
  const [price, setPrice] =useState('');
  const [stock,setStock] = useState('')
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false)


  const [deletingProduct,setDeletingProduct] = useState(null)

  useEffect(() => {
    const fetchProducts= async () => {
      setLoading(true);
      try {
        const res =await api.get('/products')
        setProducts(res.data.products);
      } catch (err) {
        console.log('fetchProducts error => ', err)
        setError(`failed to load products!!`)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts();
  }, [])

  const openAddModal= () => {
    setEditingProduct(null);
    setName('')
    setDescription("");
    setPrice('')
    setStock('');
    setImageUrl('')
    setShowFormModal(true);
  }

  const openEditModal = (product) => {
    setEditingProduct(product);
    setName(product.name)
    setDescription(product.description ||'');
    setPrice(product.price)
    setStock(product.stock);
    setImageUrl(product.imageUrl||"")
    setShowFormModal(true)
  }

  const handleUploadImg = async (e) =>{
    const file = e.target.files[0]
    if(!file) return
    const formData = new FormData()
    formData.append('image', file)

    setUploading(true)
    setError('')

    try {
    const res = await api.post('/upload', formData)
    setImageUrl(res.data.imageUrl)
  } catch (err) {
    console.log('handleImageUpload error ===>',err)
    setError('Image upload failed!')
  }finally{
    setUploading(false)
  }
}




  const handleSave= async (e) => {
    e.preventDefault();
    setError('')

    const productData = {
      name,
      description : description,
      price: Number(price),
      stock :Number(stock),
      imageUrl : imageUrl
    };

    try {
      if(editingProduct){
        const res =await api.put(`/products/${editingProduct.id}`,
          productData,
          {headers : {Authorization: `Bearer ${token}`}}
        );
        setProducts(
          products.map((item) =>
            item.id === editingProduct.id ? res.data.product : item
          )
        )
      } else {
        const res = await api.post('/products', 
          productData,
          {headers: { Authorization : `Bearer ${token}` }}
        );
        setProducts([...products, res.data.product])
      }

      setShowFormModal(false);
    } catch (err) {
      console.log('handleSave error=> ', err)
      setError(err.response?.data?.message || `failed to save product!!`)
    }
  }

  const handleDelete= async () => {
    if(!deletingProduct) return;
    setError('')

    try {
      await api.delete(`/products/${deletingProduct.id}`, 
        {headers : {Authorization: `Bearer ${token}`}}
      );
      setProducts(products.filter((item) => item.id !== deletingProduct.id))
      setDeletingProduct(null);
    } catch (err) {
      console.log('handleDelete error =======> ', err)
      setError(err.response?.data?.message || 'failed to delete product!!')
    }
  }

  const columns = [
    { header : 'ID', key:'id' },
    { header: 'Name',key : 'name' },
    { header :'Price',key:'priceText' },
    { header: 'Stock', key :'stock' },
    { header :'Actions', key: 'actions' }
  ];

  const tableData =products.map((product) => ({
    id: product.id,
    name : product.name,
    priceText: `₹${product.price}`,
    stock : product.stock,
    actions: (
      <ActionGroup>
        <EditBtn type="button" onClick={() => openEditModal(product)}>
          Edit
        </EditBtn>
        <DeleteBtn type="button" onClick={() => setDeletingProduct(product)}>
          Delete
        </DeleteBtn>
      </ActionGroup>
    )
  }))

  return (
    <div>
      <Header>

        <h1>Products</h1>

        <AddBtn type="button" onClick={openAddModal}>+ Add Product</AddBtn>
      </Header>

      <ProductsSection>

        {error && <ErrorText>{error}</ErrorText>}

        {loading ? (<EmptyBox>Loading products...</EmptyBox>) 
          : tableData.length === 0 ? (<EmptyBox>No products yet. Click "+ Add Product" to create one.</EmptyBox>
        ) : (<Table columns={columns} data={tableData} />)}
      </ProductsSection>

      <Modal isOpen={showFormModal} onClose={() => setShowFormModal(false)}>

        <ModalTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</ModalTitle>


        <Form onSubmit={handleSave}>
          <InputGroup>
            <Label>Product Name</Label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </InputGroup>

          <InputGroup>
            <Label>Description</Label>
            <Input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </InputGroup>

          <InputGroup>
            <Label>Price (₹)</Label>
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </InputGroup>

          <InputGroup>
            <Label>Stock</Label>
            <Input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </InputGroup>

          <InputGroup>
            <Label>Image File</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleUploadImg}
            />
            {uploading && <small>Uploading the img,,to Azure</small>}
            {!uploading && imageUrl && <small>img uploadeddone!!</small>}
          </InputGroup>

          <ModalActions>
            <CancelBtn type="button" onClick={() => setShowFormModal(false)}>
              Cancel
            </CancelBtn>


            <SaveBtn type="submit">
              {editingProduct ? 'Update' : 'Save'}
            </SaveBtn>
          </ModalActions>
        </Form>
      </Modal>

      <Modal
        isOpen={deletingProduct !== null}
        onClose={() => setDeletingProduct(null)}>
        <ModalTitle>Delete Product</ModalTitle>


        <ModalText>
          Are you sure you want to delete <strong>{deletingProduct?.name}</strong>?
        </ModalText>

        <ModalActions>
          <CancelBtn type="button" onClick={() => setDeletingProduct(null)}>
            Cancel
          </CancelBtn>

          <ConfirmDeleteBtn type="button" onClick={handleDelete}>
            Delete
          </ConfirmDeleteBtn>
        </ModalActions>
      </Modal>
    </div>
  )
}

export default Products;