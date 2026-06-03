import { useState, useEffect } from 'react'
import { ContentProvider } from './context/ContentContext'
import { AdminProvider } from './context/AdminContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import HelloPage from './pages/HelloPage'
import WishPage from './pages/WishPage'
import ContactPage from './pages/ContactPage'
import AdminPage from './admin/AdminPage'
import './styles/main.css'
import './styles/admin.css'
import './styles/editable.css'

function AppInner() {
  const [page, setPage] = useState('home')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    // ?admin=true → open admin panel, clean URL
    if (params.get('admin') === 'true') {
      setPage('admin')
      window.history.replaceState({}, '', '/')
      return
    }

    // Stripe return params
    if (params.get('booking') === 'success') {
      setPage('contact')
      window.history.replaceState({}, '', '/')
      setTimeout(() => alert('🎉 Booking confirmed! Stacey will reach out to confirm your dates.'), 300)
    }
    if (params.get('booking') === 'cancelled') {
      setPage('services')
      window.history.replaceState({}, '', '/')
    }
  }, [])

  const isAdmin = page === 'admin'

  return (
    <div className={`app ${isAdmin ? 'app-admin' : ''}`}>
      {!isAdmin && <Navbar currentPage={page} setPage={setPage} />}

      <main className={!isAdmin ? 'main-content' : ''}>
        {page === 'home'     && <HomePage setPage={setPage} />}
        {page === 'services' && <ServicesPage setPage={setPage} />}
        {page === 'hello'    && <HelloPage setPage={setPage} />}
        {page === 'wish'     && <WishPage setPage={setPage} />}
        {page === 'contact'  && <ContactPage />}
        {page === 'admin'    && <AdminPage setPage={setPage} />}
      </main>

      {!isAdmin && <Footer setPage={setPage} />}
    </div>
  )
}

export default function App() {
  return (
    <AdminProvider>
      <ContentProvider>
        <AppInner />
      </ContentProvider>
    </AdminProvider>
  )
}
