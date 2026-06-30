import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import Components from './pages/Components.jsx'
import Hooks from './pages/Hooks.jsx'
import './App.css'

const menuItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5h6v6H5V5Zm8 0h6v6h-6V5ZM5 13h6v6H5v-6Zm8 0h6v6h-6v-6Z" />
      </svg>
    ),
  },
  {
    label: 'Orders',
    path: '/orders',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 .01 0H17ZM5.2 6l1.2 7.2A2 2 0 0 0 8.38 15h7.85a2 2 0 0 0 1.92-1.45L20 7H7.08l-.3-2H3v1.8h2.2Z" />
      </svg>
    ),
  },
  {
    label: 'Customers',
    path: '/customers',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 19.2C3 15.8 5.4 14 8.5 14s5.5 1.8 5.5 5.2V20H3v-.8Zm11.4.8H21v-.6c0-2.8-1.9-4.4-4.5-4.4-.9 0-1.7.2-2.4.6.8.9 1.3 2.1 1.3 3.6v.8Z" />
      </svg>
    ),
  },
  {
    label: 'Products',
    path: '/products',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 2.1L6.3 8.3 12 11.5l5.7-3.2L12 5.1Zm-6 4.8v5.5l5 2.8v-5.5l-5-2.8Zm7 8.3 5-2.8V9.9l-5 2.8v5.5Z" />
      </svg>
    ),
  },
  {
    label: 'Components',
    path: '/components',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Zm0 2.3 5.2 2.9L12 11.1 6.8 8.2 12 5.3Zm-6 4.6 5 2.8v5.8l-5-2.8V9.9Zm7 8.6v-5.8l5-2.8v5.8l-5 2.8Z" />
      </svg>
    ),
  },
  {
    label: 'Hooks',
    path: '/hooks',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
      </svg>
    ),
  },
]

function PlaceholderPage({ title }) {
  return (
    <main className="content">
      <input className="search" type="search" placeholder="Search Here..." />
      <h1>{title}</h1>
      <p className="breadcrumb">Dashboard / {title}</p>
    </main>
  )
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span>Sedap</span>
        <strong>.</strong>
      </div>
      <p className="tagline">Modern Admin Dashboard</p>

      <nav className="menu" aria-label="Main navigation">
        {menuItems.map((item) => (
          <NavLink key={item.path} to={item.path}>
            <span className="menu-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Navigate to="/components" replace />} />
          <Route path="/components" element={<Components />} />
          <Route path="/hooks" element={<Hooks />} />
          <Route path="/dashboard" element={<PlaceholderPage title="Dashboard" />} />
          <Route path="/orders" element={<PlaceholderPage title="Orders" />} />
          <Route path="/customers" element={<PlaceholderPage title="Customers" />} />
          <Route path="/products" element={<PlaceholderPage title="Products" />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
