import React from 'react'

const Input = ({name, type="text", onChange, value, className="", id="", placeholder=""}) => {
    return (
        <>
           <input type={type} className={`form-control ${className}`} name={name} id={id} onChange={onChange} placeholder={placeholder} value={value} /> 
        </>
    )
}

export default Input;
