const types = {
  primary: 'component-button component-button-primary',
  secondary: 'component-button component-button-secondary',
  success: 'component-button component-button-success',
  danger: 'component-button component-button-danger',
  warning: 'component-button component-button-warning',
}

export default function Button({ children, type = 'primary' }) {
  return <button className={types[type]}>{children}</button>
}
