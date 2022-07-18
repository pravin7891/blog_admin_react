import React from 'react'

const Label = ({name, htmlfor}) => {
    return (
        <>
          <label htmlFor={htmlfor}>{name}</label> 
        </>
    )
}

export default Label;
