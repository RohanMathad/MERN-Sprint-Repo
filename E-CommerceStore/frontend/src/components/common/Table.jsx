import styled from "styled-components"

const StyledTable= styled.table`
  width:100%;
  border-collapse : collapse;
  background-color: ${({theme}) => theme.surface};
  border :1px solid ${({theme}) => theme.border};
  border-radius: 8px;
  overflow:hidden;

  th,
  td{
    padding : 0.9rem 1rem;
    text-align:left;
    border-bottom :1px solid ${({theme}) => theme.border};
    color: ${({theme}) => theme.text}
  }

  th {
    background-color : ${({theme}) => theme.primary};
    color:#ffffff;
    font-weight : 600;
  }

  tbody tr{
    cursor: ${({$clickable}) => ($clickable ? 'pointer' : 'default')};
  }

  tbody tr:hover {
    background-color : ${({$clickable,theme}) =>
      $clickable ? theme.surfaceHover : 'transparent'}
  }
`

export const Table= ({columns,data, onRowClick}) => {
  return (
    <StyledTable $clickable={Boolean(onRowClick)}>
      <thead>
        <tr>
          {columns.map((col,index) => (
            <th key={index}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr
            key={row.id || rowIndex}
            onClick={() => onRowClick && onRowClick(row)}
          >
            {columns.map((col,colIndex) => (
              <td key={colIndex}>{row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </StyledTable>
  )
}