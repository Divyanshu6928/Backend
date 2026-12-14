import React from 'react'

const FormGroup = ({label,type,placeholder,labelTitle,value,onChange}) => {
  return (
    <div className="input-container">
        <label htmlFor={label}>{labelTitle}</label>
        <input type={type} placeholder={placeholder} id={label} value={value} onChange={onChange}/>
    </div>
  )
}

export default FormGroup
