import styled from "styled-components"

const Layout= styled.div`
  display:flex;
  flex-direction: row;
  width :100%;
  min-height: 100vh
`

const BrandSection =styled.div`
  flex: 3.25;
  background-color : ${({theme}) => theme.primary};
  color: ${({theme}) => theme.surface};
  padding: 3rem;
  display: flex;
  flex-direction :column;
  justify-content: center;
`

const AppTitle= styled.h1`
  font-size:3.75rem;
  font-weight: 800;
  margin-bottom:0.75rem
`

const AppSubtitle = styled.p`
  font-size :1.15rem;
  max-width:440px;
  line-height: 1.6;
`

const FormSection= styled.div`
  flex:1.75;
  min-width: 380px;
  background-color: ${({theme}) => theme.surface};
  border-left : 1px solid ${({theme}) => theme.border};
  padding:2.5rem;
  display: flex;
  flex-direction:column;
  justify-content : center;
  align-items:center
`

export const AuthLayout = ({children}) => {
  return (
    <Layout>
      <BrandSection>
        <AppTitle>eKart</AppTitle>
        <AppSubtitle>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi optio enim quod nesciunt officiis in nobis tempore soluta hic ipsa facere nulla laboriosam a similique, iusto voluptatum quia, animi accusantium.
        </AppSubtitle>
      </BrandSection>

      <FormSection>
        {children}
      </FormSection>
    </Layout>
  )
}