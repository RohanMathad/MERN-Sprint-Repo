import React from 'react'
import styled from 'styled-components'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

const Wrapper = styled.div`
    display: flex;
    flex-direction : row;
    width: 100%;
    height : 100vh;
    overflow : hidden;
    background-color: ${({theme}) => theme.bg}
`

const SidebarWrapper = styled.div`
    flex : 0.7;
    background-color: ${({theme}) => theme.bg};
`

const  Page = styled.div`
    flex : 3.3;
    height : 100vh;
    overflow-y : auto;
    background-color: ${({theme}) => theme.bg};
`




const DashboardLayout = () => {





  return (
    <Wrapper>
        <SidebarWrapper>
           <Sidebar /> 
        </SidebarWrapper>
    
        <Page>
            <Outlet/>
            {/* <Header>
                <h1>Shop</h1>
                <SearchBar>
                    <SearchInput type="text" placeholder='Search products...' />
                    <FilterWrapper>
                      <Filter>
                        <FilterOption value="" defaultChecked disabled>Select Filter</FilterOption>
                        <FilterOption value="category">Category</FilterOption>
                        <FilterOption value="price">Price</FilterOption>
                      </Filter>  
                    </FilterWrapper>
                    
                </SearchBar>
            </Header>

            <ProductsSection>
            </ProductsSection> */}

        </Page>
    </Wrapper>
  )
}

export default DashboardLayout