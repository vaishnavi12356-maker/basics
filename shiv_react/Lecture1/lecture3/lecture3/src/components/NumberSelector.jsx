import React from "react";
import styled from "styled-components";
import { useState } from "react";
const NumberSelector = ({selectedNumber,setSelectedNumber,error,setError}) => {
  const array = [1, 2, 3, 4, 5, 6];

  console.log({selectedNumber,setSelectedNumber});
const numberSelectorHandler=(value)=>{
     setSelectedNumber(value);
     setError("");
}
  return (
    
    <NumberSelecterContainer>
        <p className="pp">{error}</p>
      <div className="flex">
        
        {array.map((value, i) => {
          return (
            <Box
              $isSelected={value === selectedNumber}
              key={i}
              onClick={()=>numberSelectorHandler(value)}
            >
              {value}
            </Box>
          );
        })}
      </div>
      <p>Select Number</p>
    </NumberSelecterContainer>
  );
};

export default NumberSelector;

const NumberSelecterContainer = styled.div`
display: flex;
flex-direction: column;

.flex{
    display:flex;
    gap:24px;
}
p{
    font-size:24px;
    font-weight:700px;
    align-self: end;
}
.pp{
    font-size: 18px;
    font-weight: 500px;
    color: red;
    margin: 4px;
}
`;

const Box = styled.div`
  height: 72px;
  width: 72px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  background-color: ${(props) => (props.$isSelected ? "black" : "white")};
  color: ${(props) => (props.$isSelected ? "white" : "black")};
`;
