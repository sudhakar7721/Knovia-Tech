import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Effects from './Effects'
import ScrollProgress from './ScrollProgress'

const AUTH_PATHS = ['/login', '/register']

export default function Layout() {
  const { pathname } = useLocation()
  // Sign in / register pages show only the form, so the footer is hidden there.
  const isAuth = AUTH_PATHS.includes(pathname)
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Effects />
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      {!isAuth && <Footer />}
    </>
  )
}
