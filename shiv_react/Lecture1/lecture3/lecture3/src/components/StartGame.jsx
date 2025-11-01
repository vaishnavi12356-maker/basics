import React from 'react'
import { Button } from '../styled/Button'
import styled from 'styled-components'

const StartGame = (props) => {
  return (
    <Container>
      <div>
        <img src="../images/dices.png" alt="" />
      </div>
      <div className='content'>
        <h1>
          DICE GAME
        </h1>
        <Button onClick={props.toggle}>Play Now</Button>
      </div>
    </Container>
  )
}

export default StartGame;
const Container = styled.div`
max-width:1180px;
display:flex;
margin:0 auto;
height:100vh;
align-items:center;

.content {
  display:flex;
  flex-direction:column;
  h1{
    font-size: 96px;
    white-space: nowrap;
    
  }
}

`



