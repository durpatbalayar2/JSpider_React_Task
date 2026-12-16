import React from 'react'

function SectionBox({children }) {

    const boxStyle ={
        border:"1px solid #000",
        padding:"16px",
        margin:"12px 0"
      
    }
  return (
    <div style={boxStyle}>{children}</div>
  )
}

export default SectionBox