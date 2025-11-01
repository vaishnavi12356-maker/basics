import React from "react";
import TotalScore from "./TotalScore";
import { useState } from "react";
import NumberSelector from "./NumberSelector";
import styled from "styled-components";
import RoleDice from "./RoleDice";
import { Button, OutlineButton } from "../styled/Button";
import Rules from "./Rules";
const GamePlay = () => {
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [rule,setRule]=useState(false);
  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const roleDice = () => {
    if (!selectedNumber) {
      setError("Please select a number to roll the dice");
      return;
    }

    const randomNumber = generateRandomNumber(1, 6);
    setCurrentDice(randomNumber);

    if (selectedNumber === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 2);
    }
    setSelectedNumber(null);
  };


  const resetScore = ()=>{
    setScore(0);
    setCurrentDice(1);
    setSelectedNumber(null);
    setError("");
  }

 
  return (
    <MainContainer>
      <div className="top_section">
        {/* total score */}
        <TotalScore score={score} />
        <NumberSelector
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
          error={error}
          setError={setError}
        />
      </div>
      <RoleDice currentDice={currentDice} roleDice={roleDice} />
      <div className="btns">
        <OutlineButton onClick={()=>resetScore()}>Reset Score</OutlineButton>
        <Button onClick={()=> setRule(rule=>!rule)}>{rule ?"Hide" :"Show"}Rules</Button>
      </div>
     {rule && <Rules/>}
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.main`
  padding-top: 70px;
  height: 100vh;          /* full screen height */
  width: 100vw;           /* full screen width */
  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: end;
  }

  .btns {
    margin-top: 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    font-size: 50px;

   }
    Button{
        align-self: center;
    }
    
  
`;
