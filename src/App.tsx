import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { RequireAuth } from './lib/auth'
import { SiteLayout } from './components/site/SiteLayout'
import { AppLayout } from './components/app/AppLayout'
import { Landing } from './pages/marketing/Landing'
import { Pricing } from './pages/marketing/Pricing'
import { Features } from './pages/marketing/Features'
import { About } from './pages/marketing/About'
import { Blog } from './pages/marketing/Blog'
import { BlogPost } from './pages/marketing/BlogPost'
import { Contact } from './pages/marketing/Contact'
import { NotFound } from './pages/marketing/NotFound'
import { Login } from './pages/auth/Login'
import { Signup } from './pages/auth/Signup'
import { ForgotPassword } from './pages/auth/ForgotPassword'
import { Styleguide } from './pages/Styleguide'
import { Dashboard } from './pages/app/Dashboard'
import { Invoices } from './pages/app/Invoices'
import { InvoiceDetail } from './pages/app/InvoiceDetail'
import { Clients } from './pages/app/Clients'
import { ClientDetail } from './pages/app/ClientDetail'
import { Expenses } from './pages/app/Expenses'
import { Reports } from './pages/app/Reports'
import { Settings } from './pages/app/Settings'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Landing />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="features" element={<Features />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="styleguide" element={<Styleguide />} />
        <Route
          path="app"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="invoices/:id" element={<InvoiceDetail />} />
          <Route path="clients" element={<Clients />} />
          <Route path="clients/:id" element={<ClientDetail />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<SiteLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
