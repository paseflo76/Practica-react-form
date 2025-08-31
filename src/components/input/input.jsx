import React from 'react'
import './input.css'

export default function Input({ label, type, register, name, rules, error }) {
  return (
    <div className='input-field'>
      <label className='input-label'>{label}</label>
      <input type={type} {...register(name, rules)} className='input-element' />
      {error && <p className='input-error'>{error.message}</p>}
    </div>
  )
}
