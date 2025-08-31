import React from 'react'
import { useForm } from 'react-hook-form'

import './registroform.css'
import Input from '../input/input'
import {
  emailRules,
  passwordRules,
  usernameRules
} from '../validation/validation'

export default function RegistroForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = (data) => console.log(data)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='registro-form'>
      <h2 className='registro-title'>Registro</h2>

      <Input
        label='Nombre de usuario'
        type='text'
        register={register}
        name='username'
        rules={usernameRules}
        error={errors.username}
      />
      <Input
        label='Correo electrónico'
        type='email'
        register={register}
        name='email'
        rules={emailRules}
        error={errors.email}
      />
      <Input
        label='Contraseña'
        type='password'
        register={register}
        name='password'
        rules={passwordRules}
        error={errors.password}
      />

      <button type='submit' className='registro-button'>
        Registrarse
      </button>
    </form>
  )
}
