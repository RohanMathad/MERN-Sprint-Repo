import {createGlobalStyle} from "styled-components"

export const GlobalStyles= createGlobalStyle`
  *{
    margin:0;
    padding: 0;
    box-sizing :border-box;
  }

    body {
      font-family: 'Inter',system-ui,-apple-system, sans-serif;
      background-color: ${({theme}) => theme.bg};
      color : ${({theme}) => theme.text};
      transition: background-color 0.2s ease,color 0.2s ease
    }

  a{
    text-decoration: none;
    color:inherit;
  }

  button {
    font-family : inherit;
    cursor:pointer
  }
`