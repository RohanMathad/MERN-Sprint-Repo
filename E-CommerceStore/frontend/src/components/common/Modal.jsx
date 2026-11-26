import styled from "styled-components"

const Overlay= styled.div`
  position:fixed;
  inset : 0;
  background: rgba(0, 0, 0, 0.5);
  display :flex;
  align-items: center;
  justify-content:center;
  z-index : 1000
`

const Box =styled.div`
  background : ${({theme}) => theme.surface};
  color: ${({theme}) => theme.text};
  border: 1px solid ${({theme}) => theme.border};
  border-radius :8px;
  padding: 1.5rem;
  width:90%;
  max-width : 400px;
`

export const Modal= ({isOpen,onClose, children}) => {
  if(!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <Box onClick={(e) => e.stopPropagation()}>
        {children}
      </Box>
    </Overlay>
  )
}