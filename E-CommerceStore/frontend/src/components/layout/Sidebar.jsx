import styled from 'styled-components'
import { useTheme } from '../../context/ThemeContext'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useState } from 'react'
import { Modal } from '../common/Modal'




const MENU_ITEMS = {
    admin: [
        { label: 'Products', path: '/dashboard/products' },
        { label: 'Bills', path: '/dashboard/bills' }
    ],
    user: [
        { label: 'Shop', path: '/dashboard/shop' },
        { label: 'Cart', path: '/dashboard/cart' },
        { label: 'Bills', path: '/dashboard/bills' } // same no change wrt the admin ka part..
    ]
}


const Wrapper = styled.div`
    //padding : 1.5rem;
    background : ${({ theme }) => theme.primary};
    color : ${({ theme }) => theme.surface};
    height : 100vh;
    display : flex;
    flex-direction : column;
    gap : 1rem;
    justify-content : space-between;

    width:${({$collapsed}) => $collapsed ? '70px' : '240px'};
    transition : width 0.3s ease;
    overflow : hidden;


`


const Header = styled.div`
    padding : 1.5rem;   
    display : flex;
    justify-content : ${({$collapsed}) => $collapsed ? 'center' : 'space-between'};
    align-items : center;
`

const CollapseBtn = styled.button`
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.35);
    color: ${({ theme }) => theme.surface};
    border-radius: 4px;
    padding: 0.3rem 0.55rem;
    font-size: 0.85rem;
    font-weight: 600;

    &:hover {
        background-color: ${({ theme }) => theme.primaryHover};
    }
`


const Options = styled.div`
    margin-top : 2rem;
`

const OptionButton = styled.button`
    width : 100%;
    padding :${({ $collapsed }) => ($collapsed ? '1rem 0' : '1rem 1.5rem')};
    background-color : transparent;
    color : ${({ theme }) => theme.surface};
    border : none;
    font-size : 0.95rem;
    font-weight : 500;
    text-align :${({ $collapsed }) => ($collapsed ? 'center' : 'left')};

    &:hover {
        transition : all 0.3s ease-in-out;
        background-color : ${({ theme }) => theme.primaryHover};
        color : ${({ theme }) => theme.surfaceHover};
    }

    &.active {
        background-color : ${({ theme }) => theme.primaryHover};
    }
`


const SidebarFooter = styled.div`
    display: flex;
    flex-direction : column;
`
const ThemeToggleBtn = styled.div`
    width : 100%;
    padding :${({ $collapsed }) => ($collapsed ? '1.25rem 0' : '1.5rem')};
    background-color: transparent;
    color: ${({ theme }) => theme.surface};
    border: none;
    font-size : 0.95rem;
    font-weight : 500;
    text-align :${({ $collapsed }) => ($collapsed ? 'center' : 'left')};

    &:hover {
        transition : all 0.3s ease-in-out;
        background-color : ${({ theme }) => theme.primaryHover};
        color : ${({ theme }) => theme.surfaceHover};
        cursor : pointer;
    }

`

const LogoutBtn = styled.button`
    width : 100%;
    padding :${({ $collapsed }) => ($collapsed ? '1.25rem 0' : '1.5rem 1.5rem')};
    background-color : transparent;
    color : ${({ theme }) => theme.surface};
    border : none;
    font-size : 0.95rem;
    font-weight : 500;
    text-align :${({ $collapsed }) => ($collapsed ? 'center' : 'left')};
    

    &:hover {
        transition : all 0.3s ease-in-out;
        background-color : ${({ theme }) => theme.primaryHover};
        color : ${({ theme }) => theme.surfaceHover};
    }
`
const ModalTitle = styled.h3`
    font-size : 1.15rem;
    margin-bottom : 0.5rem;
`

const ModalText = styled.p`
    font-size : 0.95rem;
    color : ${({ theme }) => theme.textMuted};
    margin-bottom : 1.5rem;
`

const ModalActions = styled.div`
    display : flex;
    justify-content : flex-end;
    gap : 0.75rem;
`

const CancelBtn = styled.button`
    padding : 0.55rem 1rem;
    border-radius : 6px;
    border : 1px solid ${({ theme }) => theme.border};
    background-color : ${({ theme }) => theme.bg};
    color : ${({ theme }) => theme.text};
    font-weight : 500;
`

const ConfirmBtn = styled.button`
    padding : 0.55rem 1rem;
    border-radius : 6px;
    border : none;
    background-color : ${({ theme }) => theme.danger};
    color : #ffffff;
    font-weight : 600;
`



const Sidebar = () => {

    const { user, logout } = useAuth()
    const { isDark, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const location = useLocation()

    const [showLogoutModal, setShowLogoutModal] = useState(false)
    const [isCollapsed, setIsCollapsed] = useState(false) 
    const name = user?.name
    const role = user?.role

    const handleConfirmLogout = () => {
        setShowLogoutModal(false)
        logout()
        navigate('/', { replace: true })
    }

    const currentSidebarItems = role === 'admin' ? MENU_ITEMS.admin : MENU_ITEMS.user

    return (
        <div>
            <Wrapper $collapsed={isCollapsed}>
                <div>
                    <Header $collapsed={isCollapsed}>
                        {!isCollapsed &&(
                            <div>
                                <h1>{name ? name : 'Name'}</h1>
                                <p>{role ? role : 'User'}</p>
                            </div>
                        )}
                        <CollapseBtn
                            type="button"
                            onClick={()=> setIsCollapsed(!isCollapsed)}
                            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}>
                            {isCollapsed ? '>>' :'<<'}
                        </CollapseBtn>
                    </Header>

                    <Options>
                        {currentSidebarItems.map((item) => (
                            <OptionButton
                                key={item.path}
                                $collapsed={isCollapsed}
                                title={item.label}
                                className={location.pathname === item.path ? 'active' : ''}
                                onClick={() => navigate(item.path)}>
                                {isCollapsed ? item.label[0] : item.label}
                            </OptionButton>
                        ))}
                    </Options>
                </div>

                <SidebarFooter>
                    <ThemeToggleBtn type='button' onClick={toggleTheme} $collapsed={isCollapsed} title={`Visibility : ${isDark ? 'Dark' : 'Light'}`}>
                        {isCollapsed ? (isDark ? 'Dark' : 'Light') : `Visibility : ${isDark ? 'Dark' : 'Light'}`}
                    </ThemeToggleBtn>
                    <LogoutBtn 
                        $collapsed={isCollapsed}
                        title="Logout"
                        onClick={()=> setShowLogoutModal(true)}>
                        Logout
                    </LogoutBtn>
                </SidebarFooter>

            </Wrapper>

            {showLogoutModal && (
                <Modal
                    isOpen={showLogoutModal}
                    onClose={()=> setShowLogoutModal(false)}>
                    <ModalTitle>Confirm Logout</ModalTitle>
                    <ModalText>Are you sure you want to logout?</ModalText>
                    <ModalActions>
                        <CancelBtn type="button" onClick={()=> setShowLogoutModal(false)}>Cancel
                        </CancelBtn>
                        <ConfirmBtn type="button" onClick={handleConfirmLogout}>Yes, Logout
                        </ConfirmBtn>
                    </ModalActions>
                </Modal>
            )}
        </div>
    )
}

export default Sidebar