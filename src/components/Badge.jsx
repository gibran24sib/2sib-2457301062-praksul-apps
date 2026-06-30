const types = {
  primary: 'component-badge component-badge-primary',
  secondary: 'component-badge component-badge-secondary',
  success: 'component-badge component-badge-success',
  danger: 'component-badge component-badge-danger',
  warning: 'component-badge component-badge-warning',
}

export default function Badge({ children, type = 'primary' }) {
  return <span className={types[type]}>{children}</span>
}
