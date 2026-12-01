import { useEffect, useState } from "react"
import axios from 'axios'
import styled from "styled-components"
import api from "../../../../api/axiosInstance"

const Header = styled.div`
    padding: 1.5rem 1.5rem 1rem 1.5rem;
    border-bottom :1px solid ${({ theme }) => theme.border};
    display:flex;
    flex-direction: row;
    justify-content : space-between;
    align-items:center
`

const SearchBar = styled.div`
    display : flex;
    align-items: center;
    gap:0.5rem;
    padding: 0.5rem 1rem;
    border-radius :6px;
    background-color: ${({ theme }) => theme.surface};
    color: ${({ theme }) => theme.textMuted};
`

const ProductsSection = styled.div`
    padding:1.5rem
`

const SearchInput = styled.input`
    width :100%;
    padding: 0.5rem 0.75rem;
    border:none;
    background-color: transparent;
    color : ${({ theme }) => theme.text};
    font-size:0.95rem;

    &:focus {
        outline: none
    }
`

const FilterWrapper = styled.div`
    padding:0 0.75rem;
    background-color : ${({ theme }) => theme.primary};
    border-radius: 6px;
`

const Filter = styled.select`
    padding : 0.5rem;
    border: none;
    background-color: ${({ theme }) => theme.primary};
    color : ${({ theme }) => theme.surface};
    font-size: 0.95rem;
    border-radius:6px;

    &:hover {
        color: ${({ theme }) => theme.surfaceHover}
    }
    
    &:focus {
        outline :none;
    }
`

const FilterOption = styled.option`
    background-color: ${({ theme }) => theme.primary};
    color : ${({ theme }) => theme.surface};
    font-size:0.95rem;

    &:hover {
        color: ${({ theme }) => theme.surfaceHover};
        background-color : ${({ theme }) => theme.primaryHover}
    }
    
    &:focus {
        outline: none;
    }
    
    &:disabled {
        color :${({ theme }) => theme.border};
    }
`

//products
const ProductGrid = styled.div`
    display:grid;
    grid-template-columns : repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.25rem
`

const ProductCard = styled.div`
    background-color : ${({ theme }) => theme.surface};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius:8px;
    overflow : hidden;
    display: flex;
    flex-direction:column;
    justify-content : space-between;
`

const ProductImg = styled.img`
    width:100%;
    height : 160px;
    background-color: ${({ theme }) => theme.bg}
`

const CardBody = styled.div`
    padding :1rem;
    display: flex;
    flex-direction: column;
    gap : 0.4rem;
    flex:1;
`

const ProductTitle = styled.h3`
    font-size:1.05rem;
    color : ${({ theme }) => theme.text}
`

const ProductDesc = styled.p`
    font-size : 0.85rem;
    color: ${({ theme }) => theme.textMuted};
    flex: 1;
`

const CardRow = styled.div`
    display:flex;
    justify-content : space-between;
    align-items: center;
    margin-top:0.5rem
`

const Price = styled.span`
    font-size : 1.1rem;
    font-weight: 700;
    color: ${({ theme }) => theme.primary};
`

const Stock = styled.span`
    font-size:0.8rem;
    color : ${({ theme }) => theme.textMuted}
`

const AddToCartBtn = styled.button`
    margin-top : 0.75rem;
    width:100%;
    padding: 0.6rem;
    background-color : ${({ theme }) => theme.primary};
    color:#ffffff;
    border: none;
    border-radius:6px;
    font-weight : 600;

    &:hover {
        background-color: ${({ theme }) => theme.primaryHover};
    }

    &:disabled {
        opacity :0.5;
        cursor: not-allowed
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

const Shop = () => {
    const [products, setProducts] = useState([])
    const [search, setSearch] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [loading, setLoading] = useState(true)
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search)
        }, 400);

        return () => clearTimeout(timer)
    }, [search])

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/products?search=${debouncedSearch}`)
                setProducts(res.data.products || []);
            } catch (err) {
                console.log('fetchProducts error =======> ', err)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [debouncedSearch])

    const handleAddToCart = (product) => {
        const existing = cart.find((item) => item.id === product.id);
        let updatedCart

        if (existing) {
            if (existing.quantity >= product.stock) return;
            updatedCart = cart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        } else {
            updatedCart = [...cart, { ...product, quantity: 1 }];
        }

        setCart(updatedCart)
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    }

    const filteredProducts = products.filter((item) =>
        item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    )

    return (
        <>
            <Header>
                <h1>Shop</h1>
                <SearchBar>
                    <SearchInput
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </SearchBar>
            </Header>

            <ProductsSection>
                {loading ? (<EmptyBox>Loading products...</EmptyBox>)
                    : filteredProducts.length === 0 ? (<EmptyBox>Product doesnt exist search something else</EmptyBox>) : (
                        <ProductGrid>
                            {filteredProducts.map((product) => {
                                const inCart = cart.find((item) => item.id === product.id);
                                const outOfStock = product.stock === 0 || (inCart && inCart.quantity >= product.stock)

                                return (
                                    <ProductCard key={product.id}>
                                        <ProductImg
                                            src={product.imageUrl || 'https://via.placeholder.com/300x160?text=eKart'}
                                            alt={product.name}/>
                                        <CardBody>
                                            <ProductTitle>{product.name}</ProductTitle>
                                            <ProductDesc>{product.description || 'Available on eKart'}</ProductDesc>
                                            <CardRow>
                                                <Price>₹{product.price}</Price>
                                                <Stock>{product.stock > 0 ? `Stock: ${product.stock}` : 'Out of stock'}</Stock>
                                            </CardRow>
                                            <AddToCartBtn
                                                type="button"
                                                disabled={outOfStock}
                                                onClick={() => handleAddToCart(product)}>
                                                {inCart ? `Add to Cart (${inCart.quantity})` : 'Add to Cart'}
                                            </AddToCartBtn>
                                        </CardBody>
                                    </ProductCard>
                                )
                            })}
                        </ProductGrid>
                    )}
            </ProductsSection>
        </>
    )
}

export default Shop;