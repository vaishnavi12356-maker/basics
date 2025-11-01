import styled from "styled-components";
export const Button = styled.button`

color:#FFFFFF;
padding:10px 18px;
min-width:220px;
border:none;
background: #000000;
border-radius: 5px;
align-self: flex-end;
  border:1px solid transparent;
    transition: all 0.4s ease-in-out;
    cursor: pointer;


&:hover{
  background-color: white;
  color:black;
  border:1px solid black;
  transition: all 0.3s ease-in-out;
}
`
export const OutlineButton = styled(Button)`
background: white;
color:black;
border:1px solid black;

&:hover{
  background-color: black;
  color:white;
  border:1px solid transparent;
}

`
