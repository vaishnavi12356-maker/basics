import React from 'react'
import EX2 from './EX2'

const EX = (props) => {
  return (
    <>
    <div>
      Main hun {props.name}
    </div>
    <EX2 user = {props.name}/>
    </>
    
  )
}

export default EX
