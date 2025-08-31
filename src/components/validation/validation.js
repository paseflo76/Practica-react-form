export const usernameRules = { required: 'Campo requerido' }

export const emailRules = {
  required: 'Campo requerido',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Formato de correo inválido'
  }
}

export const passwordRules = {
  required: 'Campo requerido',
  pattern: {
    value: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/,
    message: 'Mínimo 8 caracteres, una mayúscula y un número requeridos'
  }
}
