import { useState } from "react"
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import styled from 'styled-components'
import { AuthLayout } from "../../../components/layout/AuthLayout"
import { useAuth } from "../../../context/AuthContext.jsx"
import api from "../../../api/axiosInstance.js"

const FormWrapper = styled.div`
  width:100%;
  max-width : 380px;
`

const Title = styled.h2`
  font-size: 1.75rem;
  font-weight :700;
  color: ${({ theme }) => theme.text};
  margin-bottom:0.4rem
`

const Subtitle = styled.p`
  font-size :0.95rem;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 1.75rem;
`

const Form = styled.form`
  display:flex;
  flex-direction: column;
  gap : 1.1rem
`

const InputGroup = styled.div`
  position : relative;
  display: flex;
  flex-direction :column;
  gap:0.4rem;
`

const Label = styled.label`
  font-size:0.875rem;
  font-weight: 500;
  color : ${({ theme }) => theme.text}
`

const Input = styled.input`
  padding :0.65rem 0.85rem;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius:6px;
  background-color : ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 0.95rem;

  &:focus {
    outline:none;
    border-color : ${({ theme }) => theme.primary}
  }
`

const ShowBtn = styled.button`
  position: absolute;
  right: 1.5rem;
  bottom : 0.75rem;
  background: none;
  border: none;
  color: ${({ theme }) => theme.primary};
  font-size: 0.8rem;
  font-weight: 600;
`

const SubmitBtn = styled.button`
  margin-top:0.5rem;
  padding: 0.75rem;
  background-color : ${({ theme }) => theme.primary};
  color:#ffffff;
  border: none;
  border-radius :6px;
  font-weight: 600;
  font-size:0.95rem;

  &:hover {
    background-color: ${({ theme }) => theme.primaryHover};
  }

  &:disabled {
    opacity :0.6;
    cursor: not-allowed
  }
`

const ErrorMsg = styled.p`
  position : absolute;
  bottom : 4rem;
  right : 8rem;
  color: ${({ theme }) => theme.danger};
  background-color : rgba(239, 68, 68, 0.1);
  padding:0.6rem 0.8rem;
  border-radius: 6px;
  font-size :0.85rem;

`

const SwitchText = styled.p`
  margin-top: 1.25rem;
  text-align:center;
  font-size : 0.9rem;
  color: ${({ theme }) => theme.textMuted};

  a{
    color: ${({ theme }) => theme.primary};
    font-weight :600
  }
`

export const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState("")
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const {login} = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('')
    setLoading(true);

    try {
      
      const res = await api.post('/auth/login', {
        email,
        password: password
      });

      login(res.data.data, res.data.token);

      navigate('/dashboard')
    } catch (err) {
      console.log('login error =======> ', err)
      setError(err.response?.data?.message || `login failed.. please try again!!`)
    } finally {
      setLoading(false);
      setTimeout(() => {
        setError('')
      }, 3000)
    }
  }

  return (
    <AuthLayout>
      <FormWrapper>
        <Title>Welcome back</Title>
        <Subtitle>Sign in to your eKart account</Subtitle>

        <Form onSubmit={handleSubmit}>
          {error && <ErrorMsg>{error}</ErrorMsg>}

          <InputGroup>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </InputGroup>

          <InputGroup>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <ShowBtn
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </ShowBtn>
          </InputGroup>

          <SubmitBtn type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </SubmitBtn>
        </Form>

        <SwitchText>
          dont have an account?? <Link to="/register">Register here..</Link>
        </SwitchText>
      </FormWrapper>
    </AuthLayout>
  )
}